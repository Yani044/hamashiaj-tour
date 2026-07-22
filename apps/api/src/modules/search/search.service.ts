import type { SearchQuery } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";

function destinationFilter(query: SearchQuery) {
  return {
    slug: query.destinationSlug,
    country: query.country ? { equals: query.country, mode: "insensitive" as const } : undefined,
    province: query.province ? { equals: query.province, mode: "insensitive" as const } : undefined,
    city: query.city ? { equals: query.city, mode: "insensitive" as const } : undefined,
  };
}

export const searchService = {
  async search(query: SearchQuery) {
    switch (query.type) {
      case "EXCURSION":
        return this.searchExcursions(query);
      case "GROUP_TRIP":
        return this.searchGroupTrips(query);
      case "PACKAGE":
        return this.searchPackages(query);
      case "ACCOMMODATION":
      default:
        return this.searchAccommodations(query);
    }
  },

  async searchAccommodations(query: SearchQuery) {
    const where: Prisma.AccommodationWhereInput = {
      status: "PUBLISHED",
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
      destination: destinationFilter(query),
      maxCapacity: query.passengers ? { gte: query.passengers } : undefined,
      basePrice: { gte: query.minPrice, lte: query.maxPrice },
      amenities: query.serviceIds?.length ? { some: { id: { in: query.serviceIds } } } : undefined,
      calendarDays:
        query.checkIn && query.checkOut
          ? {
              none: {
                date: { gte: new Date(query.checkIn), lt: new Date(query.checkOut) },
                status: { in: ["BOOKED", "BLOCKED"] },
              },
            }
          : undefined,
    };

    const orderBy: Prisma.AccommodationOrderByWithRelationInput =
      query.sort === "price_asc"
        ? { basePrice: "asc" }
        : query.sort === "price_desc"
          ? { basePrice: "desc" }
          : query.sort === "newest"
            ? { createdAt: "desc" }
            : { featured: "desc" };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.accommodation.findMany({
        where,
        orderBy,
        skip,
        take,
        include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
      }),
      prisma.accommodation.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async searchExcursions(query: SearchQuery) {
    const where: Prisma.ExcursionWhereInput = {
      status: "PUBLISHED",
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
      destination: destinationFilter(query),
      price: { gte: query.minPrice, lte: query.maxPrice },
    };

    const orderBy: Prisma.ExcursionOrderByWithRelationInput =
      query.sort === "price_asc"
        ? { price: "asc" }
        : query.sort === "price_desc"
          ? { price: "desc" }
          : query.sort === "newest"
            ? { createdAt: "desc" }
            : { featured: "desc" };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.excursion.findMany({
        where,
        orderBy,
        skip,
        take,
        include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
      }),
      prisma.excursion.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async searchGroupTrips(query: SearchQuery) {
    const where: Prisma.GroupTripWhereInput = {
      status: "OPEN",
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
      destination: destinationFilter(query),
      price: { gte: query.minPrice, lte: query.maxPrice },
      maxPax: query.passengers ? { gte: query.passengers } : undefined,
      departureDate: query.checkIn ? { gte: new Date(query.checkIn) } : undefined,
      returnDate: query.checkOut ? { lte: new Date(query.checkOut) } : undefined,
    };

    const orderBy: Prisma.GroupTripOrderByWithRelationInput =
      query.sort === "price_asc"
        ? { price: "asc" }
        : query.sort === "price_desc"
          ? { price: "desc" }
          : query.sort === "newest"
            ? { createdAt: "desc" }
            : { departureDate: "asc" };

    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.groupTrip.findMany({
        where,
        orderBy,
        skip,
        take,
        include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
      }),
      prisma.groupTrip.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async searchPackages(query: SearchQuery) {
    const where: Prisma.PackageWhereInput = {
      status: "PUBLISHED",
      name: query.q ? { contains: query.q, mode: "insensitive" } : undefined,
      destination: destinationFilter(query),
      price: { gte: query.minPrice, lte: query.maxPrice },
      isInternational: query.isInternational,
    };

    const orderBy: Prisma.PackageOrderByWithRelationInput =
      query.sort === "price_asc"
        ? { price: "asc" }
        : query.sort === "price_desc"
          ? { price: "desc" }
          : query.sort === "newest"
            ? { createdAt: "desc" }
            : { featured: "desc" };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.package.findMany({
        where,
        orderBy,
        skip,
        take,
        include: { destination: true, images: { orderBy: { order: "asc" }, take: 1 } },
      }),
      prisma.package.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },
};
