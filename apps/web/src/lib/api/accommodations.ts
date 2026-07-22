import type {
  AdminListQuery,
  PaginatedResult,
  SearchQuery,
  UpsertAccommodationInput,
  UpsertCalendarDayInput,
  UpsertSeasonInput,
} from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { AdminAccommodation, Accommodation, AccommodationSummary, CalendarDay, Season } from "@/types/catalog";

export function getAccommodationBySlug(slug: string) {
  return apiFetch<Accommodation>(`/accommodations/${slug}`);
}

export function getFeaturedAccommodations(limit = 6) {
  return apiFetch<AccommodationSummary[]>("/accommodations", { searchParams: { limit } });
}

export function searchAccommodations(query: Partial<SearchQuery>) {
  return apiFetch<PaginatedResult<AccommodationSummary>>("/search", {
    searchParams: {
      q: query.q,
      destinationSlug: query.destinationSlug,
      checkIn: query.checkIn,
      checkOut: query.checkOut,
      passengers: query.passengers,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      serviceIds: query.serviceIds,
      sort: query.sort,
      page: query.page,
      pageSize: query.pageSize,
    },
  });
}

export function adminListAccommodations(query: Partial<AdminListQuery>) {
  return adminFetch<PaginatedResult<AdminAccommodation>>("/accommodations/admin", { searchParams: query });
}

export function adminGetAccommodation(id: string) {
  return adminFetch<AdminAccommodation>(`/accommodations/admin/${id}`);
}

export function adminCreateAccommodation(input: UpsertAccommodationInput) {
  return adminFetch<AdminAccommodation>("/accommodations", { method: "POST", body: input });
}

export function adminUpdateAccommodation(id: string, input: UpsertAccommodationInput) {
  return adminFetch<AdminAccommodation>(`/accommodations/${id}`, { method: "PUT", body: input });
}

export function adminDeleteAccommodation(id: string) {
  return adminFetch<{ deleted: true }>(`/accommodations/${id}`, { method: "DELETE" });
}

export function adminDuplicateAccommodation(id: string) {
  return adminFetch<AdminAccommodation>(`/accommodations/${id}/duplicate`, { method: "POST" });
}

export function adminSetAccommodationStatus(id: string, status: "DRAFT" | "PUBLISHED" | "HIDDEN") {
  return adminFetch<AdminAccommodation>(`/accommodations/${id}/status`, { method: "PATCH", body: { status } });
}

export function adminSetAccommodationFeatured(id: string, featured: boolean) {
  return adminFetch<AdminAccommodation>(`/accommodations/${id}/featured`, { method: "PATCH", body: { featured } });
}

export function adminListSeasons(accommodationId: string) {
  return adminFetch<Season[]>(`/accommodations/${accommodationId}/seasons`);
}

export function adminAddSeason(accommodationId: string, input: UpsertSeasonInput) {
  return adminFetch<Season>(`/accommodations/${accommodationId}/seasons`, { method: "POST", body: input });
}

export function adminUpdateSeason(accommodationId: string, seasonId: string, input: UpsertSeasonInput) {
  return adminFetch<Season>(`/accommodations/${accommodationId}/seasons/${seasonId}`, { method: "PUT", body: input });
}

export function adminRemoveSeason(accommodationId: string, seasonId: string) {
  return adminFetch<{ deleted: true }>(`/accommodations/${accommodationId}/seasons/${seasonId}`, { method: "DELETE" });
}

export function adminListCalendarDays(accommodationId: string) {
  return adminFetch<CalendarDay[]>(`/accommodations/${accommodationId}/calendar`);
}

export function adminUpsertCalendarDay(accommodationId: string, input: UpsertCalendarDayInput) {
  return adminFetch<CalendarDay>(`/accommodations/${accommodationId}/calendar`, { method: "PUT", body: input });
}

export function adminRemoveCalendarDay(accommodationId: string, dayId: string) {
  return adminFetch<{ deleted: true }>(`/accommodations/${accommodationId}/calendar/${dayId}`, { method: "DELETE" });
}
