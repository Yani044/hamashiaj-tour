import type { Request, Response } from "express";
import { AppError } from "../../shared/AppError";
import { ok } from "../../shared/apiResponse";
import { isProductFkField } from "../../shared/productFk";
import { imagesService } from "./images.service";

function parseField(raw: unknown) {
  if (typeof raw !== "string" || !isProductFkField(raw)) {
    throw AppError.validation("Tipo de producto inválido");
  }
  return raw;
}

export const imagesController = {
  async sign(req: Request, res: Response) {
    const result = imagesService.signUpload(req.body.folder);
    return ok(res, result);
  },

  async attach(req: Request, res: Response) {
    const image = await imagesService.attach(req.body);
    return ok(res, image, 201);
  },

  async reorder(req: Request, res: Response) {
    const field = parseField(req.params.field);
    const images = await imagesService.reorder(field, req.params.productId as string, req.body.imageIds);
    return ok(res, images);
  },

  async setMain(req: Request, res: Response) {
    const field = parseField(req.params.field);
    await imagesService.setMain(field, req.params.productId as string, req.params.imageId as string);
    return ok(res, { updated: true });
  },

  async remove(req: Request, res: Response) {
    await imagesService.remove(req.params.imageId as string);
    return ok(res, { deleted: true });
  },
};
