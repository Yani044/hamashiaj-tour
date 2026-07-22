import { prisma } from "../../prisma/client";

async function countAll(status: "PUBLISHED" | undefined) {
  const [accommodations, excursions, groupTrips, packages] = await Promise.all([
    prisma.accommodation.count({ where: status ? { status } : undefined }),
    prisma.excursion.count({ where: status ? { status } : undefined }),
    prisma.groupTrip.count({ where: status ? { status: "OPEN" } : undefined }),
    prisma.package.count({ where: status ? { status } : undefined }),
  ]);
  return accommodations + excursions + groupTrips + packages;
}

async function countFeatured() {
  const [accommodations, excursions, groupTrips, packages] = await Promise.all([
    prisma.accommodation.count({ where: { featured: true } }),
    prisma.excursion.count({ where: { featured: true } }),
    prisma.groupTrip.count({ where: { featured: true } }),
    prisma.package.count({ where: { featured: true } }),
  ]);
  return accommodations + excursions + groupTrips + packages;
}

export const dashboardService = {
  async getStats() {
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [totalListings, activeListings, featuredListings, totalInquiries, upcomingTrips, mostConsulted, recentInquiries] =
      await Promise.all([
        countAll(undefined),
        countAll("PUBLISHED"),
        countFeatured(),
        prisma.inquiry.count(),
        prisma.groupTrip.findMany({
          where: { departureDate: { gte: now } },
          orderBy: { departureDate: "asc" },
          take: 5,
          select: { id: true, name: true, slug: true, departureDate: true, availableSlots: true },
        }),
        prisma.inquiry.groupBy({
          by: ["productLabel", "productType"],
          _count: { _all: true },
          orderBy: { _count: { productLabel: "desc" } },
          take: 5,
        }),
        prisma.inquiry.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
      ]);

    const monthly = new Map<string, number>();
    for (let i = 0; i < 6; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthly.set(key, 0);
    }
    for (const inquiry of recentInquiries) {
      const key = `${inquiry.createdAt.getFullYear()}-${String(inquiry.createdAt.getMonth() + 1).padStart(2, "0")}`;
      if (monthly.has(key)) monthly.set(key, (monthly.get(key) ?? 0) + 1);
    }

    return {
      totalListings,
      activeListings,
      featuredListings,
      totalInquiries,
      upcomingTrips,
      mostConsulted: mostConsulted.map((row) => ({
        productLabel: row.productLabel,
        productType: row.productType,
        count: row._count._all,
      })),
      monthlyInquiries: Array.from(monthly.entries()).map(([month, count]) => ({ month, count })),
    };
  },
};
