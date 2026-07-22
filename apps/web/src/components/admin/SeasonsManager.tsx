"use client";

import type { UpsertSeasonInput } from "@hamashiaj/shared-types";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/format";
import type { Season } from "@/types/catalog";

const EMPTY: UpsertSeasonInput = { name: "", startDate: "", endDate: "", priceModifier: 1 };

export function SeasonsManager({
  seasons,
  onAdd,
  onRemove,
}: {
  seasons: Season[];
  onAdd: (input: UpsertSeasonInput) => Promise<void>;
  onRemove: (seasonId: string) => Promise<void>;
}) {
  const [form, setForm] = useState<UpsertSeasonInput>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Season | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onAdd(form);
      setForm(EMPTY);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <DataTable
        rows={seasons}
        rowKey={(row) => row.id}
        emptyLabel="Todavía no hay temporadas cargadas."
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "Desde", cell: (row) => formatDate(row.startDate.slice(0, 10)) },
          { header: "Hasta", cell: (row) => formatDate(row.endDate.slice(0, 10)) },
          { header: "Modificador de precio", cell: (row) => `x${row.priceModifier}` },
        ]}
        actions={(row) => (
          <Button variant="ghost" size="icon-sm" onClick={() => setDeleteTarget(row)} aria-label="Eliminar temporada">
            <Trash2 className="size-4" />
          </Button>
        )}
      />

      <form onSubmit={handleAdd} className="grid gap-3 rounded-md border p-4 sm:grid-cols-4">
        <Input placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <Input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
        <Input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
        <div className="flex gap-2">
          <Input
            type="number"
            step="0.1"
            placeholder="x1.2"
            value={form.priceModifier}
            onChange={(e) => setForm({ ...form, priceModifier: Number(e.target.value) })}
            required
          />
          <Button type="submit" size="icon" disabled={saving} aria-label="Agregar temporada">
            <Plus className="size-4" />
          </Button>
        </div>
      </form>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar la temporada "${deleteTarget?.name}"?`}
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await onRemove(deleteTarget.id);
        }}
      />
    </div>
  );
}
