import type { MetadataRoute } from "next";
import { getSitemapUrls } from "@/lib/api/sitemap";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/buscar", priority: 0.8 },
  { path: "/alojamientos", priority: 0.8 },
  { path: "/excursiones", priority: 0.8 },
  { path: "/viajes-grupales", priority: 0.8 },
  { path: "/paquetes", priority: 0.8 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    priority,
  }));

  const productUrls = await getSitemapUrls().catch(() => []);
  const productEntries: MetadataRoute.Sitemap = productUrls.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: new Date(entry.updatedAt),
    priority: 0.6,
  }));

  return [...staticEntries, ...productEntries];
}
