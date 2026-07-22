import type {
  AdminListQuery,
  PaginatedResult,
  SearchQuery,
  UpsertCalendarDayInput,
  UpsertExcursionInput,
} from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { AdminExcursion, CalendarDay, Excursion, ExcursionSummary } from "@/types/catalog";

export function getExcursionBySlug(slug: string) {
  return apiFetch<Excursion>(`/excursions/${slug}`);
}

export function getFeaturedExcursions(limit = 6) {
  return apiFetch<ExcursionSummary[]>("/excursions", { searchParams: { limit } });
}

export function searchExcursions(query: Partial<SearchQuery>) {
  return apiFetch<PaginatedResult<ExcursionSummary>>("/search", {
    searchParams: {
      type: "EXCURSION",
      q: query.q,
      destinationSlug: query.destinationSlug,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      sort: query.sort,
      page: query.page,
      pageSize: query.pageSize,
    },
  });
}

export function adminListExcursions(query: Partial<AdminListQuery>) {
  return adminFetch<PaginatedResult<AdminExcursion>>("/excursions/admin", { searchParams: query });
}

export function adminGetExcursion(id: string) {
  return adminFetch<AdminExcursion>(`/excursions/admin/${id}`);
}

export function adminCreateExcursion(input: UpsertExcursionInput) {
  return adminFetch<AdminExcursion>("/excursions", { method: "POST", body: input });
}

export function adminUpdateExcursion(id: string, input: UpsertExcursionInput) {
  return adminFetch<AdminExcursion>(`/excursions/${id}`, { method: "PUT", body: input });
}

export function adminDeleteExcursion(id: string) {
  return adminFetch<{ deleted: true }>(`/excursions/${id}`, { method: "DELETE" });
}

export function adminDuplicateExcursion(id: string) {
  return adminFetch<AdminExcursion>(`/excursions/${id}/duplicate`, { method: "POST" });
}

export function adminSetExcursionStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
  return adminFetch<AdminExcursion>(`/excursions/${id}/status`, { method: "PATCH", body: { status } });
}

export function adminSetExcursionFeatured(id: string, featured: boolean) {
  return adminFetch<AdminExcursion>(`/excursions/${id}/featured`, { method: "PATCH", body: { featured } });
}

export function adminListExcursionCalendarDays(excursionId: string) {
  return adminFetch<CalendarDay[]>(`/excursions/${excursionId}/calendar`);
}

export function adminUpsertExcursionCalendarDay(excursionId: string, input: UpsertCalendarDayInput) {
  return adminFetch<CalendarDay>(`/excursions/${excursionId}/calendar`, { method: "PUT", body: input });
}

export function adminRemoveExcursionCalendarDay(excursionId: string, dayId: string) {
  return adminFetch<{ deleted: true }>(`/excursions/${excursionId}/calendar/${dayId}`, { method: "DELETE" });
}
