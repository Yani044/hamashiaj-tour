"use client";

import { Copy, Pencil, Star, StarOff, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { RowActionsMenu } from "@/components/admin/RowActionsMenu";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  adminDeleteGroupTrip,
  adminDuplicateGroupTrip,
  adminListGroupTrips,
  adminSetGroupTripFeatured,
} from "@/lib/api/group-trips";
import { formatDate, formatPrice } from "@/lib/format";
import type { AdminGroupTrip } from "@/types/catalog";

export default function AdminGroupTripsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<AdminGroupTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<AdminGroupTrip | null>(null);

  function load() {
    setLoading(true);
    adminListGroupTrips({ q: q || undefined, page: 1, pageSize: 50 })
      .then((result) => setRows(result.items))
      .finally(() => setLoading(false));
  }

  useEffect(load, [q]);

  async function toggleFeatured(row: AdminGroupTrip) {
    const updated = await adminSetGroupTripFeatured(row.id, !row.featured);
    setRows((prev) => prev.map((item) => (item.id === row.id ? updated : item)));
  }

  async function duplicate(row: AdminGroupTrip) {
    await adminDuplicateGroupTrip(row.id);
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Viajes grupales</h1>
        <Link href="/admin/viajes-grupales/nuevo" className={buttonVariants()}>
          Nuevo viaje grupal
        </Link>
      </div>

      <Input placeholder="Buscar por nombre…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />

      <DataTable
        rows={rows}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay viajes grupales cargados."}
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "Destino", cell: (row) => row.destination.name },
          { header: "Salida", cell: (row) => formatDate(row.departureDate.slice(0, 10)) },
          { header: "Precio", cell: (row) => formatPrice(row.price) },
          { header: "Cupos", cell: (row) => row.availableSlots },
          { header: "Estado", cell: (row) => <StatusBadge status={row.status} /> },
          {
            header: "Destacado",
            cell: (row) => (row.featured ? <Badge>Sí</Badge> : <span className="text-muted-foreground">—</span>),
          },
        ]}
        actions={(row) => (
          <RowActionsMenu
            actions={[
              { label: "Editar", icon: Pencil, onClick: () => router.push(`/admin/viajes-grupales/${row.id}`) },
              { label: "Duplicar", icon: Copy, onClick: () => duplicate(row) },
              {
                label: row.featured ? "Quitar destacado" : "Destacar",
                icon: row.featured ? StarOff : Star,
                onClick: () => toggleFeatured(row),
              },
              {
                label: "Eliminar",
                icon: Trash2,
                destructive: true,
                separatorBefore: true,
                onClick: () => setDeleteTarget(row),
              },
            ]}
          />
        )}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar "${deleteTarget?.name}"?`}
        description="Esta acción no se puede deshacer."
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeleteGroupTrip(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}
