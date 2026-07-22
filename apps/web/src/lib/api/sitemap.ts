import { apiFetch } from "@/lib/api-client";

export interface SitemapEntry {
  path: string;
  updatedAt: string;
}

export function getSitemapUrls() {
  return apiFetch<SitemapEntry[]>("/sitemap/urls");
}
