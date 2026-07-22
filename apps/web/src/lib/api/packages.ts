import type {
  AdminListQuery,
  PaginatedResult,
  SearchQuery,
  UpsertItineraryDayInput,
  UpsertPackageInput,
} from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { AdminPackage, ItineraryDay, Package, PackageSummary } from "@/types/catalog";

export function getPackageBySlug(slug: string) {
  return apiFetch<Package>(`/packages/${slug}`);
}

export function getFeaturedPackages(limit = 6) {
  return apiFetch<PackageSummary[]>("/packages", { searchParams: { limit } });
}

export function searchPackages(query: Partial<SearchQuery>) {
  return apiFetch<PaginatedResult<PackageSummary>>("/search", {
    searchParams: {
      type: "PACKAGE",
      q: query.q,
      destinationSlug: query.destinationSlug,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      isInternational: query.isInternational,
      sort: query.sort,
      page: query.page,
      pageSize: query.pageSize,
    },
  });
}

export function adminListPackages(query: Partial<AdminListQuery>) {
  return adminFetch<PaginatedResult<AdminPackage>>("/packages/admin", { searchParams: query });
}

export function adminGetPackage(id: string) {
  return adminFetch<AdminPackage>(`/packages/admin/${id}`);
}

export function adminCreatePackage(input: UpsertPackageInput) {
  return adminFetch<AdminPackage>("/packages", { method: "POST", body: input });
}

export function adminUpdatePackage(id: string, input: UpsertPackageInput) {
  return adminFetch<AdminPackage>(`/packages/${id}`, { method: "PUT", body: input });
}

export function adminDeletePackage(id: string) {
  return adminFetch<{ deleted: true }>(`/packages/${id}`, { method: "DELETE" });
}

export function adminDuplicatePackage(id: string) {
  return adminFetch<AdminPackage>(`/packages/${id}/duplicate`, { method: "POST" });
}

export function adminSetPackageStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
  return adminFetch<AdminPackage>(`/packages/${id}/status`, { method: "PATCH", body: { status } });
}

export function adminSetPackageFeatured(id: string, featured: boolean) {
  return adminFetch<AdminPackage>(`/packages/${id}/featured`, { method: "PATCH", body: { featured } });
}

export function adminListPackageItinerary(packageId: string) {
  return adminFetch<ItineraryDay[]>(`/packages/${packageId}/itinerary`);
}

export function adminAddPackageItineraryDay(packageId: string, input: UpsertItineraryDayInput) {
  return adminFetch<ItineraryDay>(`/packages/${packageId}/itinerary`, { method: "POST", body: input });
}

export function adminRemovePackageItineraryDay(packageId: string, dayId: string) {
  return adminFetch<{ deleted: true }>(`/packages/${packageId}/itinerary/${dayId}`, { method: "DELETE" });
}
