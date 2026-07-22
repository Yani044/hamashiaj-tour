"use client";

import type { UpsertCalendarDayInput } from "@hamashiaj/shared-types";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDate } from "@/lib/format";
import type { CalendarDay } from "@/types/catalog";

const EMPTY: UpsertCalendarDayInput = { date: "", status: "BLOCKED" };

export function CalendarManager({
  days,
  onUpsert,
  onRemove,
}: {
  days: CalendarDay[];
  onUpsert: (input: UpsertCalendarDayInput) => Promise<void>;
  onRemove: (dayId: string) => Promise<void>;
}) {
  const [form, setForm] = useState<UpsertCalendarDayInput>(EMPTY);
  const [saving, setSaving] = useState(false);
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onUpsert(form);
      setForm(EMPTY);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Por defecto todas las fechas están disponibles. Marcá acá las que estén ocupadas o bloqueadas.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-4">
        <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        <Select value={form.status} onValueChange={(value) => value && setForm({ ...form, status: value as UpsertCalendarDayInput["status"] })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="AVAILABLE">Disponible</SelectItem>
            <SelectItem value="BOOKED">Ocupado</SelectItem>
            <SelectItem value="BLOCKED">Bloqueado</SelectItem>
          </SelectContent>
        </Select>
        <Input
          type="number"
          min={0}
          placeholder="Precio especial (opcional)"
          value={form.priceOverride ?? ""}
          onChange={(e) => setForm({ ...form, priceOverride: e.target.value ? Number(e.target.value) : undefined })}
        />
        <Button type="submit" disabled={saving} className="gap-2">
          <Plus className="size-4" />
          Guardar fecha
        </Button>
      </form>

      <DataTable
        rows={sorted}
        rowKey={(row) => row.id}
        emptyLabel="No hay fechas marcadas como ocupadas o bloqueadas."
        columns={[
          { header: "Fecha", cell: (row) => formatDate(row.date.slice(0, 10)) },
          { header: "Estado", cell: (row) => <StatusBadge status={row.status} /> },
          { header: "Precio especial", cell: (row) => row.priceOverride ?? "—" },
        ]}
        actions={(row) => (
          <Button variant="ghost" size="icon-sm" onClick={() => onRemove(row.id)} aria-label="Quitar fecha">
            <Trash2 className="size-4" />
          </Button>
        )}
      />
    </div>
  );
}
