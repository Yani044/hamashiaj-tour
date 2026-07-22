"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MonthlyChart } from "@/components/admin/MonthlyChart";
import { StatsCard } from "@/components/admin/StatsCard";
import { getDashboardStats, type DashboardStats } from "@/lib/api/dashboard";
import { formatDate } from "@/lib/format";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch(() => setError("No pudimos cargar las estadísticas."));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {stats && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatsCard label="Publicaciones totales" value={stats.totalListings} />
            <StatsCard label="Productos activos" value={stats.activeListings} />
            <StatsCard label="Destacados" value={stats.featuredListings} />
            <StatsCard label="Consultas recibidas" value={stats.totalInquiries} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border bg-card p-5">
              <h2 className="font-semibold">Consultas por mes</h2>
              <div className="mt-4">
                <MonthlyChart data={stats.monthlyInquiries} />
              </div>
            </div>

            <div className="rounded-lg border bg-card p-5">
              <h2 className="font-semibold">Más consultados</h2>
              {stats.mostConsulted.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">Todavía no hay consultas registradas.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {stats.mostConsulted.map((item, index) => (
                    <li key={`${item.productLabel}-${index}`} className="flex items-center justify-between text-sm">
                      <span>{item.productLabel}</span>
                      <span className="font-medium">{item.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-5">
            <h2 className="font-semibold">Próximos viajes grupales</h2>
            {stats.upcomingTrips.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">No hay viajes grupales próximos.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {stats.upcomingTrips.map((trip) => (
                  <li key={trip.id} className="flex items-center justify-between text-sm">
                    <Link href={`/admin/viajes-grupales/${trip.id}`} className="font-medium hover:underline">
                      {trip.name}
                    </Link>
                    <span className="text-muted-foreground">
                      {formatDate(trip.departureDate.slice(0, 10))} · {trip.availableSlots} cupos
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
