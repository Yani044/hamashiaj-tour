"use client";

import { Check, Star, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { RowActionsMenu } from "@/components/admin/RowActionsMenu";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { adminApproveReview, adminDeleteReview, adminListReviews } from "@/lib/api/reviews";
import { formatDate } from "@/lib/format";
import type { AdminReview } from "@/types/catalog";

const STATUS_TABS = [
  { value: "ALL", label: "Todas" },
  { value: "PENDING", label: "Pendientes" },
  { value: "APPROVED", label: "Aprobadas" },
];

function productLink(review: AdminReview) {
  return review.accommodation ?? review.excursion ?? review.groupTrip ?? review.package;
}

export default function AdminReviewsPage() {
  const [status, setStatus] = useState("ALL");
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<AdminReview | null>(null);

  function load() {
    setLoading(true);
    const approved = status === "ALL" ? undefined : status === "APPROVED";
    adminListReviews({ approved, page: 1, pageSize: 50 })
      .then((result) => setReviews(result.items))
      .finally(() => setLoading(false));
  }

  useEffect(load, [status]);

  async function handleApprove(review: AdminReview, approved: boolean) {
    setReviews((prev) => prev.map((item) => (item.id === review.id ? { ...item, approved } : item)));
    await adminApproveReview(review.id, approved);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Opiniones</h1>

      <Tabs value={status} onValueChange={(value) => value && setStatus(value)}>
        <TabsList>
          {STATUS_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <DataTable
        rows={reviews}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "No hay opiniones en esta categoría."}
        columns={[
          { header: "Fecha", cell: (row) => formatDate(row.createdAt.slice(0, 10)) },
          { header: "Producto", cell: (row) => productLink(row)?.name ?? "—" },
          { header: "Autor", cell: (row) => `${row.authorName} · ${row.authorEmail}` },
          {
            header: "Calificación",
            cell: (row) => (
              <span className="inline-flex items-center gap-1">
                {row.rating} <Star className="size-3.5 fill-current" />
              </span>
            ),
          },
          { header: "Comentario", cell: (row) => <p className="max-w-xs truncate">{row.comment}</p> },
          {
            header: "Estado",
            cell: (row) => (row.approved ? <Badge>Aprobada</Badge> : <Badge variant="secondary">Pendiente</Badge>),
          },
        ]}
        actions={(row) => (
          <RowActionsMenu
            actions={[
              row.approved
                ? { label: "Rechazar", icon: X, onClick: () => handleApprove(row, false) }
                : { label: "Aprobar", icon: Check, onClick: () => handleApprove(row, true) },
              { label: "Eliminar", icon: Trash2, destructive: true, separatorBefore: true, onClick: () => setDeleteTarget(row) },
            ]}
          />
        )}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar la opinión de "${deleteTarget?.authorName}"?`}
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeleteReview(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}
