import type { UpsertDestinationInput } from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { Destination } from "@/types/catalog";

export function getDestinations(featuredOnly = false) {
  return apiFetch<Destination[]>("/destinations", { searchParams: { featured: featuredOnly } });
}

export function getDestinationBySlug(slug: string) {
  return apiFetch<Destination>(`/destinations/${slug}`);
}

export function adminCreateDestination(input: UpsertDestinationInput) {
  return adminFetch<Destination>("/destinations", { method: "POST", body: input });
}

export function adminUpdateDestination(id: string, input: UpsertDestinationInput) {
  return adminFetch<Destination>(`/destinations/${id}`, { method: "PUT", body: input });
}

export function adminDeleteDestination(id: string) {
  return adminFetch<{ deleted: true }>(`/destinations/${id}`, { method: "DELETE" });
}
