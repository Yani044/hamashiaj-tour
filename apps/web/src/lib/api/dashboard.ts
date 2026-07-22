import { adminFetch } from "@/lib/admin-api-client";

export interface DashboardStats {
  totalListings: number;
  activeListings: number;
  featuredListings: number;
  totalInquiries: number;
  upcomingTrips: { id: string; name: string; slug: string; departureDate: string; availableSlots: number }[];
  mostConsulted: { productLabel: string; productType: string; count: number }[];
  monthlyInquiries: { month: string; count: number }[];
}

export function getDashboardStats() {
  return adminFetch<DashboardStats>("/dashboard/stats");
}
