"use client";

import type { UpsertDestinationInput } from "@hamashiaj/shared-types";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { RowActionsMenu } from "@/components/admin/RowActionsMenu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  adminCreateDestination,
  adminDeleteDestination,
  adminUpdateDestination,
  getDestinations,
} from "@/lib/api/destinations";
import type { Destination } from "@/types/catalog";

const EMPTY_FORM: UpsertDestinationInput = {
  name: "",
  country: "",
  province: "",
  city: "",
  description: "",
  featured: false,
  order: 0,
};

export default function AdminDestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Destination | null>(null);
  const [form, setForm] = useState<UpsertDestinationInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Destination | null>(null);

  function loadDestinations() {
    setLoading(true);
    getDestinations(false)
      .then(setDestinations)
      .finally(() => setLoading(false));
  }

  useEffect(loadDestinations, []);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  }

  function openEdit(destination: Destination) {
    setEditing(destination);
    setForm({
      name: destination.name,
      country: destination.country,
      province: destination.province ?? "",
      city: destination.city ?? "",
      description: destination.description ?? "",
      imageUrl: destination.imageUrl ?? undefined,
      featured: destination.featured,
      order: destination.order,
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await adminUpdateDestination(editing.id, form);
      else await adminCreateDestination(form);
      setDialogOpen(false);
      loadDestinations();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Destinos</h1>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="size-4" />
          Nuevo destino
        </Button>
      </div>

      <DataTable
        rows={destinations}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay destinos cargados."}
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "País", cell: (row) => row.country },
          { header: "Provincia / Ciudad", cell: (row) => [row.province, row.city].filter(Boolean).join(" / ") || "—" },
          {
            header: "Destacado",
            cell: (row) => (row.featured ? <Badge>Destacado</Badge> : <span className="text-muted-foreground">—</span>),
          },
        ]}
        actions={(row) => (
          <RowActionsMenu
            actions={[
              { label: "Editar", icon: Pencil, onClick: () => openEdit(row) },
              { label: "Eliminar", icon: Trash2, destructive: true, separatorBefore: true, onClick: () => setDeleteTarget(row) },
            ]}
          />
        )}
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar destino" : "Nuevo destino"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Nombre</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">País</label>
                <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Provincia</label>
                <Input value={form.province ?? ""} onChange={(e) => setForm({ ...form, province: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Ciudad</label>
                <Input value={form.city ?? ""} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Descripción</label>
              <Textarea
                rows={3}
                value={form.description ?? ""}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">URL de imagen</label>
              <Input
                type="url"
                value={form.imageUrl ?? ""}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between rounded-md border p-3">
              <span className="text-sm font-medium">Destacado en la home</span>
              <Switch checked={form.featured} onCheckedChange={(checked) => setForm({ ...form, featured: checked })} />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Guardando…" : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar "${deleteTarget?.name}"?`}
        description="Esta acción no se puede deshacer."
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeleteDestination(deleteTarget.id);
          loadDestinations();
        }}
      />
    </div>
  );
}
