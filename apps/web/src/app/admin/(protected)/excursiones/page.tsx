"use client";

import { Copy, Eye, EyeOff, Pencil, Star, StarOff, Trash2 } from "lucide-react";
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
  adminDeleteExcursion,
  adminDuplicateExcursion,
  adminListExcursions,
  adminSetExcursionFeatured,
  adminSetExcursionStatus,
} from "@/lib/api/excursions";
import { formatPrice } from "@/lib/format";
import type { AdminExcursion } from "@/types/catalog";

export default function AdminExcursionsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<AdminExcursion[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<AdminExcursion | null>(null);

  function load() {
    setLoading(true);
    adminListExcursions({ q: q || undefined, page: 1, pageSize: 50 })
      .then((result) => setRows(result.items))
      .finally(() => setLoading(false));
  }

  useEffect(load, [q]);

  async function toggleStatus(row: AdminExcursion) {
    const next = row.status === "PUBLISHED" ? "HIDDEN" : "PUBLISHED";
    const updated = await adminSetExcursionStatus(row.id, next);
    setRows((prev) => prev.map((item) => (item.id === row.id ? updated : item)));
  }

  async function toggleFeatured(row: AdminExcursion) {
    const updated = await adminSetExcursionFeatured(row.id, !row.featured);
    setRows((prev) => prev.map((item) => (item.id === row.id ? updated : item)));
  }

  async function duplicate(row: AdminExcursion) {
    await adminDuplicateExcursion(row.id);
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Excursiones</h1>
        <Link href="/admin/excursiones/nuevo" className={buttonVariants()}>
          Nueva excursión
        </Link>
      </div>

      <Input placeholder="Buscar por nombre…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />

      <DataTable
        rows={rows}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay excursiones cargadas."}
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "Destino", cell: (row) => row.destination.name },
          { header: "Precio", cell: (row) => formatPrice(row.price) },
          { header: "Estado", cell: (row) => <StatusBadge status={row.status} /> },
          {
            header: "Destacado",
            cell: (row) => (row.featured ? <Badge>Sí</Badge> : <span className="text-muted-foreground">—</span>),
          },
        ]}
        actions={(row) => (
          <RowActionsMenu
            actions={[
              { label: "Editar", icon: Pencil, onClick: () => router.push(`/admin/excursiones/${row.id}`) },
              { label: "Duplicar", icon: Copy, onClick: () => duplicate(row) },
              {
                label: row.status === "PUBLISHED" ? "Ocultar" : "Publicar",
                icon: row.status === "PUBLISHED" ? EyeOff : Eye,
                onClick: () => toggleStatus(row),
              },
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
          await adminDeleteExcursion(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}
