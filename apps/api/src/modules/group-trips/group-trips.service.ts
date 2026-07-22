import type { AdminListQuery, UpsertGroupTripInput } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { uniqueSlug } from "../../shared/slugify";

const publicInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
  itineraryDays: { orderBy: { dayNumber: "asc" } as const },
  reviews: { where: { approved: true }, orderBy: { createdAt: "desc" } as const, take: 10 },
} satisfies Prisma.GroupTripInclude;

const adminInclude = {
  destination: true,
  images: { orderBy: { order: "asc" } as const },
  itineraryDays: { orderBy: { dayNumber: "asc" } as const },
} satisfies Prisma.GroupTripInclude;

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.groupTrip.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

export const groupTripsService = {
  async listFeaturedPublic(limit = 6) {
    return prisma.groupTrip.findMany({
      where: { status: "OPEN", featured: true },
      orderBy: { departureDate: "asc" },
      take: limit,
      include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
    });
  },

  async listAdmin(query: AdminListQuery) {
    const where: Prisma.GroupTripWhereInput = {
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
    };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.groupTrip.findMany({ where, include: adminInclude, orderBy: { departureDate: "asc" }, skip, take }),
      prisma.groupTrip.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async getBySlug(slug: string) {
    const groupTrip = await prisma.groupTrip.findUnique({ where: { slug }, include: publicInclude });
    if (!groupTrip) throw AppError.notFound("Viaje grupal no encontrado");
    return groupTrip;
  },

  async getById(id: string) {
    const groupTrip = await prisma.groupTrip.findUnique({ where: { id }, include: adminInclude });
    if (!groupTrip) throw AppError.notFound("Viaje grupal no encontrado");
    return groupTrip;
  },

  async create(input: UpsertGroupTripInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.groupTrip.create({
      data: { ...input, departureDate: new Date(input.departureDate), returnDate: new Date(input.returnDate), slug },
      include: adminInclude,
    });
  },

  async update(id: string, input: UpsertGroupTripInput) {
    await this.getById(id);
    return prisma.groupTrip.update({
      where: { id },
      data: { ...input, departureDate: new Date(input.departureDate), returnDate: new Date(input.returnDate) },
      include: adminInclude,
    });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.groupTrip.delete({ where: { id } });
  },

  async duplicate(id: string) {
    const original = await this.getById(id);
    const slug = await uniqueSlug(`${original.name}-copia`, (candidate) => slugExists(candidate));

    return prisma.groupTrip.create({
      data: {
        name: `${original.name} (copia)`,
        slug,
        minPax: original.minPax,
        maxPax: original.maxPax,
        availableSlots: original.availableSlots,
        departureDate: original.departureDate,
        returnDate: original.returnDate,
        hotelInfo: original.hotelInfo,
        transportInfo: original.transportInfo,
        coordinatorName: original.coordinatorName,
        price: original.price,
        status: "OPEN",
        featured: false,
        destinationId: original.destinationId,
      },
      include: adminInclude,
    });
  },

  async setStatus(id: string, status: "OPEN" | "FULL" | "CLOSED") {
    await this.getById(id);
    return prisma.groupTrip.update({ where: { id }, data: { status }, include: adminInclude });
  },

  async setFeatured(id: string, featured: boolean) {
    await this.getById(id);
    return prisma.groupTrip.update({ where: { id }, data: { featured }, include: adminInclude });
  },
};
