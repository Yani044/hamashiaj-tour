import type { CategoryAppliesTo, UpsertCategoryInput, UpsertServiceInput } from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";
import type { Category, Service } from "@/types/catalog";

export function getCategories(appliesTo?: CategoryAppliesTo) {
  return apiFetch<Category[]>("/categories", { searchParams: { appliesTo } });
}

export function adminCreateCategory(input: UpsertCategoryInput) {
  return adminFetch<Category>("/categories", { method: "POST", body: input });
}

export function adminUpdateCategory(id: string, input: UpsertCategoryInput) {
  return adminFetch<Category>(`/categories/${id}`, { method: "PUT", body: input });
}

export function adminDeleteCategory(id: string) {
  return adminFetch<{ deleted: true }>(`/categories/${id}`, { method: "DELETE" });
}

export function getServices() {
  return apiFetch<Service[]>("/services");
}

export function adminCreateService(input: UpsertServiceInput) {
  return adminFetch<Service>("/services", { method: "POST", body: input });
}

export function adminUpdateService(id: string, input: UpsertServiceInput) {
  return adminFetch<Service>(`/services/${id}`, { method: "PUT", body: input });
}

export function adminDeleteService(id: string) {
  return adminFetch<{ deleted: true }>(`/services/${id}`, { method: "DELETE" });
}
