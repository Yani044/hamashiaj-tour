import { adminFetch } from "@/lib/admin-api-client";
import { apiFetch } from "@/lib/api-client";

export function getWhatsappPhone() {
  return apiFetch<{ whatsappPhone: string }>("/site-config/whatsapp-phone");
}

export function adminSetWhatsappPhone(value: string) {
  return adminFetch<{ whatsappPhone: string }>("/site-config/whatsapp-phone", { method: "PUT", body: { value } });
}
