import type { UpsertPromotionInput } from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { Promotion } from "@/types/catalog";

export function getActivePromotions() {
  return apiFetch<Promotion[]>("/promotions");
}

export function adminListPromotions() {
  return adminFetch<Promotion[]>("/promotions/admin");
}

export function adminCreatePromotion(input: UpsertPromotionInput) {
  return adminFetch<Promotion>("/promotions", { method: "POST", body: input });
}

export function adminUpdatePromotion(id: string, input: UpsertPromotionInput) {
  return adminFetch<Promotion>(`/promotions/${id}`, { method: "PUT", body: input });
}

export function adminDeletePromotion(id: string) {
  return adminFetch<{ deleted: true }>(`/promotions/${id}`, { method: "DELETE" });
}
