"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { refreshSession } from "@/lib/api/auth";
import { useAuthStore } from "@/store/authStore";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { accessToken, user, setAuth, clear } = useAuthStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (accessToken && user) {
      setChecking(false);
      return;
    }

    refreshSession()
      .then((result) => {
        if (user) setAuth(result.accessToken, user);
        else throw new Error("no cached user");
      })
      .catch(() => {
        clear();
        router.replace("/admin/login");
      })
      .finally(() => setChecking(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Verificando sesión…
      </div>
    );
  }

  if (!useAuthStore.getState().accessToken) return null;

  return <>{children}</>;
}
