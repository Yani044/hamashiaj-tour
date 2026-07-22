import type { AdminListQuery, UpsertExcursionInput } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { uniqueSlug } from "../../shared/slugify";

const publicInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
  calendarDays: true,
  reviews: { where: { approved: true }, orderBy: { createdAt: "desc" } as const, take: 10 },
} satisfies Prisma.ExcursionInclude;

const adminInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
} satisfies Prisma.ExcursionInclude;

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.excursion.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

export const excursionsService = {
  async listFeaturedPublic(limit = 6) {
    return prisma.excursion.findMany({
      where: { status: "PUBLISHED", featured: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
    });
  },

  async listAdmin(query: AdminListQuery) {
    const where: Prisma.ExcursionWhereInput = {
      status: query.status,
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
    };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.excursion.findMany({ where, include: adminInclude, orderBy: { createdAt: "desc" }, skip, take }),
      prisma.excursion.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async getBySlug(slug: string) {
    const excursion = await prisma.excursion.findUnique({ where: { slug }, include: publicInclude });
    if (!excursion) throw AppError.notFound("Excursión no encontrada");
    return excursion;
  },

  async getById(id: string) {
    const excursion = await prisma.excursion.findUnique({ where: { id }, include: adminInclude });
    if (!excursion) throw AppError.notFound("Excursión no encontrada");
    return excursion;
  },

  async create(input: UpsertExcursionInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.excursion.create({ data: { ...input, slug }, include: adminInclude });
  },

  async update(id: string, input: UpsertExcursionInput) {
    await this.getById(id);
    return prisma.excursion.update({ where: { id }, data: input, include: adminInclude });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.excursion.delete({ where: { id } });
  },

  async duplicate(id: string) {
    const original = await this.getById(id);
    const slug = await uniqueSlug(`${original.name}-copia`, (candidate) => slugExists(candidate));

    return prisma.excursion.create({
      data: {
        name: `${original.name} (copia)`,
        slug,
        description: original.description,
        duration: original.duration,
        includes: original.includes,
        excludes: original.excludes,
        departurePoint: original.departurePoint,
        schedule: original.schedule,
        price: original.price,
        status: "DRAFT",
        featured: false,
        destinationId: original.destinationId,
      },
      include: adminInclude,
    });
  },

  async setStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
    await this.getById(id);
    return prisma.excursion.update({ where: { id }, data: { status }, include: adminInclude });
  },

  async setFeatured(id: string, featured: boolean) {
    await this.getById(id);
    return prisma.excursion.update({ where: { id }, data: { featured }, include: adminInclude });
  },
};
