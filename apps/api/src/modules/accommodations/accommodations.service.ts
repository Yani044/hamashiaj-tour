import type { AdminListQuery, UpsertAccommodationInput } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { uniqueSlug } from "../../shared/slugify";

const publicInclude = {
  destination: true,
  category: true,
  amenities: true,
  images: { orderBy: { order: "asc" } as const },
  seasons: true,
  calendarDays: true,
  reviews: { where: { approved: true }, orderBy: { createdAt: "desc" } as const, take: 10 },
} satisfies Prisma.AccommodationInclude;

const adminInclude = {
  destination: true,
  category: true,
  amenities: true,
  images: { orderBy: { order: "asc" } as const },
} satisfies Prisma.AccommodationInclude;

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.accommodation.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

function toCreateData(input: UpsertAccommodationInput) {
  const { amenityIds, ...rest } = input;
  return { ...rest, amenities: { connect: amenityIds.map((id) => ({ id })) } };
}

function toUpdateData(input: UpsertAccommodationInput) {
  const { amenityIds, ...rest } = input;
  return { ...rest, amenities: { set: amenityIds.map((id) => ({ id })) } };
}

export const accommodationsService = {
  async listFeaturedPublic(limit = 6) {
    return prisma.accommodation.findMany({
      where: { status: "PUBLISHED", featured: true },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
    });
  },

  async listAdmin(query: AdminListQuery) {
    const where: Prisma.AccommodationWhereInput = {
      status: query.status,
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
    };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.accommodation.findMany({ where, include: adminInclude, orderBy: { createdAt: "desc" }, skip, take }),
      prisma.accommodation.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async getBySlug(slug: string) {
    const accommodation = await prisma.accommodation.findUnique({ where: { slug }, include: publicInclude });
    if (!accommodation) throw AppError.notFound("Alojamiento no encontrado");
    return accommodation;
  },

  async getById(id: string) {
    const accommodation = await prisma.accommodation.findUnique({ where: { id }, include: adminInclude });
    if (!accommodation) throw AppError.notFound("Alojamiento no encontrado");
    return accommodation;
  },

  async create(input: UpsertAccommodationInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.accommodation.create({ data: { ...toCreateData(input), slug }, include: adminInclude });
  },

  async update(id: string, input: UpsertAccommodationInput) {
    await this.getById(id);
    return prisma.accommodation.update({ where: { id }, data: toUpdateData(input), include: adminInclude });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.accommodation.delete({ where: { id } });
  },

  async duplicate(id: string) {
    const original = await this.getById(id);
    const slug = await uniqueSlug(`${original.name}-copia`, (candidate) => slugExists(candidate));

    return prisma.accommodation.create({
      data: {
        name: `${original.name} (copia)`,
        slug,
        description: original.description,
        address: original.address,
        lat: original.lat,
        lng: original.lng,
        roomCount: original.roomCount,
        maxCapacity: original.maxCapacity,
        checkInTime: original.checkInTime,
        checkOutTime: original.checkOutTime,
        policies: original.policies,
        basePrice: original.basePrice,
        status: "DRAFT",
        featured: false,
        destinationId: original.destinationId,
        categoryId: original.categoryId,
        amenities: { connect: original.amenities.map((a) => ({ id: a.id })) },
      },
      include: adminInclude,
    });
  },

  async setStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
    await this.getById(id);
    return prisma.accommodation.update({ where: { id }, data: { status }, include: adminInclude });
  },

  async setFeatured(id: string, featured: boolean) {
    await this.getById(id);
    return prisma.accommodation.update({ where: { id }, data: { featured }, include: adminInclude });
  },
};
