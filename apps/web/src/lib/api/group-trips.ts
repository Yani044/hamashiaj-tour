import type {
  AdminListQuery,
  PaginatedResult,
  SearchQuery,
  UpsertGroupTripInput,
  UpsertItineraryDayInput,
} from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { AdminGroupTrip, GroupTrip, GroupTripSummary, ItineraryDay } from "@/types/catalog";

export function getGroupTripBySlug(slug: string) {
  return apiFetch<GroupTrip>(`/group-trips/${slug}`);
}

export function getFeaturedGroupTrips(limit = 6) {
  return apiFetch<GroupTripSummary[]>("/group-trips", { searchParams: { limit } });
}

export function searchGroupTrips(query: Partial<SearchQuery>) {
  return apiFetch<PaginatedResult<GroupTripSummary>>("/search", {
    searchParams: {
      type: "GROUP_TRIP",
      q: query.q,
      destinationSlug: query.destinationSlug,
      minPrice: query.minPrice,
      maxPrice: query.maxPrice,
      passengers: query.passengers,
      sort: query.sort,
      page: query.page,
      pageSize: query.pageSize,
    },
  });
}

export function adminListGroupTrips(query: Partial<AdminListQuery>) {
  return adminFetch<PaginatedResult<AdminGroupTrip>>("/group-trips/admin", { searchParams: query });
}

export function adminGetGroupTrip(id: string) {
  return adminFetch<AdminGroupTrip>(`/group-trips/admin/${id}`);
}

export function adminCreateGroupTrip(input: UpsertGroupTripInput) {
  return adminFetch<AdminGroupTrip>("/group-trips", { method: "POST", body: input });
}

export function adminUpdateGroupTrip(id: string, input: UpsertGroupTripInput) {
  return adminFetch<AdminGroupTrip>(`/group-trips/${id}`, { method: "PUT", body: input });
}

export function adminDeleteGroupTrip(id: string) {
  return adminFetch<{ deleted: true }>(`/group-trips/${id}`, { method: "DELETE" });
}

export function adminDuplicateGroupTrip(id: string) {
  return adminFetch<AdminGroupTrip>(`/group-trips/${id}/duplicate`, { method: "POST" });
}

export function adminSetGroupTripStatus(id: string, status: "OPEN" | "FULL" | "CLOSED") {
  return adminFetch<AdminGroupTrip>(`/group-trips/${id}/status`, { method: "PATCH", body: { status } });
}

export function adminSetGroupTripFeatured(id: string, featured: boolean) {
  return adminFetch<AdminGroupTrip>(`/group-trips/${id}/featured`, { method: "PATCH", body: { featured } });
}

export function adminListGroupTripItinerary(groupTripId: string) {
  return adminFetch<ItineraryDay[]>(`/group-trips/${groupTripId}/itinerary`);
}

export function adminAddGroupTripItineraryDay(groupTripId: string, input: UpsertItineraryDayInput) {
  return adminFetch<ItineraryDay>(`/group-trips/${groupTripId}/itinerary`, { method: "POST", body: input });
}

export function adminRemoveGroupTripItineraryDay(groupTripId: string, dayId: string) {
  return adminFetch<{ deleted: true }>(`/group-trips/${groupTripId}/itinerary/${dayId}`, { method: "DELETE" });
}
