import type { CreateReviewInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { assertExactlyOneProductFk, productFkRecord, type ProductFkInput } from "../../shared/productFk";

export const reviewsService = {
  async create(input: CreateReviewInput) {
    const { field, id } = assertExactlyOneProductFk(input as ProductFkInput);

    return prisma.review.create({
      data: {
        authorName: input.authorName,
        authorEmail: input.authorEmail,
        rating: input.rating,
        comment: input.comment,
        approved: false,
        ...productFkRecord(field, id),
      },
    });
  },

  async listAdmin(page: number, pageSize: number, approved?: boolean) {
    const where = { approved };
    const { skip, take } = paginationSkipTake(page, pageSize);

    const [items, total] = await Promise.all([
      prisma.review.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take,
        include: {
          accommodation: { select: { name: true, slug: true } },
          excursion: { select: { name: true, slug: true } },
          groupTrip: { select: { name: true, slug: true } },
          package: { select: { name: true, slug: true } },
        },
      }),
      prisma.review.count({ where }),
    ]);

    return toPaginated(items, total, page, pageSize);
  },

  async approve(id: string, approved: boolean) {
    const review = await prisma.review.findUnique({ where: { id } });
    if (!review) throw AppError.notFound("Opinión no encontrada");
    return prisma.review.update({ where: { id }, data: { approved } });
  },

  async remove(id: string) {
    const review = await prisma.review.findUnique({ where: { id } });
    if (!review) throw AppError.notFound("Opinión no encontrada");
    await prisma.review.delete({ where: { id } });
  },
};
