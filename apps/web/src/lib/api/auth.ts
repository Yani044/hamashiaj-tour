import { apiFetch } from "@/lib/api-client";
import type { AuthUser } from "@/store/authStore";

export function login(email: string, password: string) {
  return apiFetch<{ accessToken: string; user: AuthUser }>("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function refreshSession() {
  return apiFetch<{ accessToken: string }>("/auth/refresh", { method: "POST" });
}

export function logout() {
  return apiFetch<{ loggedOut: true }>("/auth/logout", { method: "POST" });
}
