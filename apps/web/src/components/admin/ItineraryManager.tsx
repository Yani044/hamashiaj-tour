"use client";

import type { UpsertItineraryDayInput } from "@hamashiaj/shared-types";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ItineraryDay } from "@/types/catalog";

const EMPTY: UpsertItineraryDayInput = { dayNumber: 1, title: "", description: "" };

export function ItineraryManager({
  days,
  onAdd,
  onRemove,
}: {
  days: ItineraryDay[];
  onAdd: (input: UpsertItineraryDayInput) => Promise<void>;
  onRemove: (dayId: string) => Promise<void>;
}) {
  const [form, setForm] = useState<UpsertItineraryDayInput>({ ...EMPTY, dayNumber: days.length + 1 });
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ItineraryDay | null>(null);
  const sorted = [...days].sort((a, b) => a.dayNumber - b.dayNumber);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onAdd(form);
      setForm({ ...EMPTY, dayNumber: form.dayNumber + 1 });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <DataTable
        rows={sorted}
        rowKey={(row) => row.id}
        emptyLabel="Todavía no hay días cargados en el itinerario."
        columns={[
          { header: "Día", cell: (row) => row.dayNumber },
          { header: "Título", cell: (row) => row.title },
          { header: "Descripción", cell: (row) => row.description ?? "—" },
        ]}
        actions={(row) => (
          <Button variant="ghost" size="icon-sm" onClick={() => setDeleteTarget(row)} aria-label="Eliminar día">
            <Trash2 className="size-4" />
          </Button>
        )}
      />

      <form onSubmit={handleAdd} className="space-y-3 rounded-md border p-4">
        <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
          <Input
            type="number"
            min={1}
            value={form.dayNumber}
            onChange={(e) => setForm({ ...form, dayNumber: Number(e.target.value) })}
            required
          />
          <Input
            placeholder="Título del día"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <Textarea
          placeholder="Descripción (opcional)"
          rows={2}
          value={form.description ?? ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <Button type="submit" disabled={saving} className="gap-2">
          <Plus className="size-4" />
          Agregar día
        </Button>
      </form>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar el día ${deleteTarget?.dayNumber}?`}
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
