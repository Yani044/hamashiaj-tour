import type { CreateInquiryInput, PaginatedResult } from "@hamashiaj/shared-types";
import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";

export interface Inquiry {
  id: string;
  productType: string;
  productLabel: string;
  checkIn: string | null;
  checkOut: string | null;
  passengers: number | null;
  customerName: string | null;
  customerPhone: string | null;
  message: string;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string;
}

export function createInquiry(input: CreateInquiryInput) {
  return apiFetch<{ id: string }>("/inquiries", { method: "POST", body: input });
}

export function adminListInquiries(params: { status?: string; page?: number; pageSize?: number }) {
  return adminFetch<PaginatedResult<Inquiry>>("/inquiries", { searchParams: params });
}

export function adminUpdateInquiryStatus(id: string, status: Inquiry["status"]) {
  return adminFetch<Inquiry>(`/inquiries/${id}/status`, { method: "PATCH", body: { status } });
}
