import { v2 as cloudinaryV2 } from "cloudinary";
import type { z } from "zod";
import { cloudinary } from "../../config/cloudinary";
import { env } from "../../config/env";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { assertExactlyOneProductFk, productFkRecord, type ProductFkField, type ProductFkInput } from "../../shared/productFk";
import type { attachImageSchema } from "./images.dto";

export const imagesService = {
  signUpload(folder: string) {
    const timestamp = Math.round(Date.now() / 1000);
    const paramsToSign = { timestamp, folder };
    const signature = cloudinaryV2.utils.api_sign_request(paramsToSign, env.CLOUDINARY_API_SECRET);

    return {
      signature,
      timestamp,
      folder,
      apiKey: env.CLOUDINARY_API_KEY,
      cloudName: env.CLOUDINARY_CLOUD_NAME,
    };
  },

  async attach(input: z.infer<typeof attachImageSchema>) {
    const { field, id } = assertExactlyOneProductFk(input as ProductFkInput);
    const fkWhere = productFkRecord(field, id);

    const currentMax = await prisma.image.aggregate({ where: fkWhere, _max: { order: true } });

    if (input.isMain) {
      await prisma.image.updateMany({ where: fkWhere, data: { isMain: false } });
    }

    return prisma.image.create({
      data: {
        url: input.url,
        publicId: input.publicId,
        isMain: input.isMain,
        order: (currentMax._max.order ?? -1) + 1,
        ...fkWhere,
      },
    });
  },

  async reorder(field: ProductFkField, productId: string, imageIds: string[]) {
    const fkWhere = productFkRecord(field, productId);
    const images = await prisma.image.findMany({ where: fkWhere });
    const validIds = new Set(images.map((image) => image.id));
    if (imageIds.some((id) => !validIds.has(id))) {
      throw AppError.validation("Alguna imagen no pertenece a este producto");
    }

    await prisma.$transaction(imageIds.map((id, index) => prisma.image.update({ where: { id }, data: { order: index } })));
    return prisma.image.findMany({ where: fkWhere, orderBy: { order: "asc" } });
  },

  async setMain(field: ProductFkField, productId: string, imageId: string) {
    const fkWhere = productFkRecord(field, productId);
    const image = await prisma.image.findFirst({ where: { id: imageId, ...fkWhere } });
    if (!image) throw AppError.notFound("Imagen no encontrada");

    await prisma.$transaction([
      prisma.image.updateMany({ where: fkWhere, data: { isMain: false } }),
      prisma.image.update({ where: { id: imageId }, data: { isMain: true } }),
    ]);
  },

  async remove(imageId: string) {
    const image = await prisma.image.findUnique({ where: { id: imageId } });
    if (!image) throw AppError.notFound("Imagen no encontrada");

    await prisma.image.delete({ where: { id: imageId } });

    try {
      await cloudinary.uploader.destroy(image.publicId);
    } catch {
      // La imagen ya fue borrada de la base; un fallo al limpiar Cloudinary no debe romper el flujo.
    }
  },
};
