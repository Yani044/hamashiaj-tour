import type { AdminListQuery, UpsertPackageInput } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { uniqueSlug } from "../../shared/slugify";

const publicInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
  itineraryDays: { orderBy: { dayNumber: "asc" } as const },
  includedExcursions: true,
  reviews: { where: { approved: true }, orderBy: { createdAt: "desc" } as const, take: 10 },
} satisfies Prisma.PackageInclude;

const adminInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
  itineraryDays: { orderBy: { dayNumber: "asc" } as const },
  includedExcursions: true,
} satisfies Prisma.PackageInclude;

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.package.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

function toCreateData(input: UpsertPackageInput) {
  const { includedExcursionIds, ...rest } = input;
  return { ...rest, includedExcursions: { connect: includedExcursionIds.map((id) => ({ id })) } };
}

function toUpdateData(input: UpsertPackageInput) {
  const { includedExcursionIds, ...rest } = input;
  return { ...rest, includedExcursions: { set: includedExcursionIds.map((id) => ({ id })) } };
}

export const packagesService = {
  async listFeaturedPublic(limit = 6) {
    return prisma.package.findMany({
      where: { status: "PUBLISHED", featured: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
    });
  },

  async listAdmin(query: AdminListQuery) {
    const where: Prisma.PackageWhereInput = {
      status: query.status,
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
    };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.package.findMany({ where, include: adminInclude, orderBy: { createdAt: "desc" }, skip, take }),
      prisma.package.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async getBySlug(slug: string) {
    const pkg = await prisma.package.findUnique({ where: { slug }, include: publicInclude });
    if (!pkg) throw AppError.notFound("Paquete no encontrado");
    return pkg;
  },

  async getById(id: string) {
    const pkg = await prisma.package.findUnique({ where: { id }, include: adminInclude });
    if (!pkg) throw AppError.notFound("Paquete no encontrado");
    return pkg;
  },

  async create(input: UpsertPackageInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.package.create({ data: { ...toCreateData(input), slug }, include: adminInclude });
  },

  async update(id: string, input: UpsertPackageInput) {
    await this.getById(id);
    return prisma.package.update({ where: { id }, data: toUpdateData(input), include: adminInclude });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.package.delete({ where: { id } });
  },

  async duplicate(id: string) {
    const original = await this.getById(id);
    const slug = await uniqueSlug(`${original.name}-copia`, (candidate) => slugExists(candidate));

    return prisma.package.create({
      data: {
        name: `${original.name} (copia)`,
        slug,
        isInternational: original.isInternational,
        hotelInfo: original.hotelInfo,
        transportInfo: original.transportInfo,
        duration: original.duration,
        servicesIncluded: original.servicesIncluded,
        requiredDocs: original.requiredDocs,
        price: original.price,
        status: "DRAFT",
        featured: false,
        destinationId: original.destinationId,
        includedExcursions: { connect: original.includedExcursions.map((e) => ({ id: e.id })) },
      },
      include: adminInclude,
    });
  },

  async setStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
    await this.getById(id);
    return prisma.package.update({ where: { id }, data: { status }, include: adminInclude });
  },

  async setFeatured(id: string, featured: boolean) {
    await this.getById(id);
    return prisma.package.update({ where: { id }, data: { featured }, include: adminInclude });
  },
};
