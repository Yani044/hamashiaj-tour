import type { CreateReviewInput, PaginatedResult } from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { AdminReview } from "@/types/catalog";

export function createReview(input: CreateReviewInput) {
  return apiFetch<{ id: string }>("/reviews", { method: "POST", body: input });
}

export function adminListReviews(params: { approved?: boolean; page?: number; pageSize?: number }) {
  return adminFetch<PaginatedResult<AdminReview>>("/reviews", { searchParams: params });
}

export function adminApproveReview(id: string, approved: boolean) {
  return adminFetch<AdminReview>(`/reviews/${id}/approve`, { method: "PATCH", body: { approved } });
}

export function adminDeleteReview(id: string) {
  return adminFetch<{ deleted: true }>(`/reviews/${id}`, { method: "DELETE" });
}
