import type { UpsertPromotionInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { assertExactlyOneProductFk, productFkRecord, type ProductFkInput } from "../../shared/productFk";

function toData(input: UpsertPromotionInput) {
  const { field, id } = assertExactlyOneProductFk(input as ProductFkInput);
  return {
    title: input.title,
    description: input.description,
    discountLabel: input.discountLabel,
    imageUrl: input.imageUrl,
    startDate: new Date(input.startDate),
    endDate: new Date(input.endDate),
    active: input.active,
    ...productFkRecord(field, id),
  };
}

export const promotionsService = {
  async listActivePublic() {
    const now = new Date();
    return prisma.promotion.findMany({
      where: { active: true, startDate: { lte: now }, endDate: { gte: now } },
      orderBy: { startDate: "asc" },
      include: {
        accommodation: { select: { name: true, slug: true } },
        excursion: { select: { name: true, slug: true } },
        groupTrip: { select: { name: true, slug: true } },
        package: { select: { name: true, slug: true } },
      },
    });
  },

  async listAdmin() {
    return prisma.promotion.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        accommodation: { select: { name: true, slug: true } },
        excursion: { select: { name: true, slug: true } },
        groupTrip: { select: { name: true, slug: true } },
        package: { select: { name: true, slug: true } },
      },
    });
  },

  async getById(id: string) {
    const promotion = await prisma.promotion.findUnique({ where: { id } });
    if (!promotion) throw AppError.notFound("Promoción no encontrada");
    return promotion;
  },

  async create(input: UpsertPromotionInput) {
    return prisma.promotion.create({ data: toData(input) });
  },

  async update(id: string, input: UpsertPromotionInput) {
    await this.getById(id);
    return prisma.promotion.update({ where: { id }, data: toData(input) });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.promotion.delete({ where: { id } });
  },
};
