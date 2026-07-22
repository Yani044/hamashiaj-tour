import { ApiClientError, apiFetch } from "@/lib/api-client";
import { refreshSession } from "@/lib/api/auth";
import { useAuthStore } from "@/store/authStore";

type RequestOptions = Parameters<typeof apiFetch>[1];

export async function adminFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = useAuthStore.getState().accessToken;

  try {
    return await apiFetch<T>(path, withAuthHeader(options, token));
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) {
      try {
        const refreshed = await refreshSession();
        const currentUser = useAuthStore.getState().user;
        if (currentUser) useAuthStore.getState().setAuth(refreshed.accessToken, currentUser);
        return await apiFetch<T>(path, withAuthHeader(options, refreshed.accessToken));
      } catch {
        useAuthStore.getState().clear();
        throw error;
      }
    }
    throw error;
  }
}

function withAuthHeader(options: RequestOptions, token: string | null): RequestOptions {
  return { ...options, headers: { ...options?.headers, Authorization: `Bearer ${token ?? ""}` } };
}
