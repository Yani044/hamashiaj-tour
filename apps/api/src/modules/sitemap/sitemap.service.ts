import { prisma } from "../../prisma/client";

export interface SitemapEntry {
  path: string;
  updatedAt: Date;
}

export const sitemapService = {
  async listPublicUrls(): Promise<SitemapEntry[]> {
    const [accommodations, excursions, groupTrips, packages] = await Promise.all([
      prisma.accommodation.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      }),
      prisma.excursion.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      }),
      prisma.groupTrip.findMany({
        where: { status: { in: ["OPEN", "FULL"] } },
        select: { slug: true, updatedAt: true },
      }),
      prisma.package.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    return [
      ...accommodations.map((a) => ({ path: `/alojamientos/${a.slug}`, updatedAt: a.updatedAt })),
      ...excursions.map((e) => ({ path: `/excursiones/${e.slug}`, updatedAt: e.updatedAt })),
      ...groupTrips.map((g) => ({ path: `/viajes-grupales/${g.slug}`, updatedAt: g.updatedAt })),
      ...packages.map((p) => ({ path: `/paquetes/${p.slug}`, updatedAt: p.updatedAt })),
    ];
  },
};
