"use client";

import { PublishStatus, type UpsertExcursionInput } from "@hamashiaj/shared-types";
import { useState } from "react";
import { DestinationSelect } from "@/components/admin/DestinationSelect";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { AdminExcursion } from "@/types/catalog";

const STATUS_LABELS: Record<string, string> = { DRAFT: "Borrador", PUBLISHED: "Publicado", HIDDEN: "Oculto" };

function linesToArray(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function toFormValues(excursion?: AdminExcursion): UpsertExcursionInput {
  if (!excursion) {
    return { name: "", price: 0, status: PublishStatus.DRAFT, featured: false, destinationId: "", includes: [], excludes: [] };
  }
  return {
    name: excursion.name,
    description: excursion.description ?? undefined,
    duration: excursion.duration ?? undefined,
    includes: excursion.includes,
    excludes: excursion.excludes,
    departurePoint: excursion.departurePoint ?? undefined,
    schedule: excursion.schedule ?? undefined,
    price: Number(excursion.price),
    status: excursion.status,
    featured: excursion.featured,
    destinationId: excursion.destination.id,
  };
}

export function ExcursionForm({
  initial,
  onSubmit,
  submitLabel = "Guardar",
}: {
  initial?: AdminExcursion;
  onSubmit: (input: UpsertExcursionInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<UpsertExcursionInput>(toFormValues(initial));
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormSection title="Información general">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Nombre</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Destino</label>
            <DestinationSelect
              value={form.destinationId}
              onChange={(value) => setForm({ ...form, destinationId: value })}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Duración</label>
            <Input
              placeholder="6 horas"
              value={form.duration ?? ""}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Punto de salida</label>
            <Input
              value={form.departurePoint ?? ""}
              onChange={(e) => setForm({ ...form, departurePoint: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Horario</label>
            <Input
              placeholder="08:00 hs"
              value={form.schedule ?? ""}
              onChange={(e) => setForm({ ...form, schedule: e.target.value })}
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Descripción</label>
            <Textarea
              rows={4}
              value={form.description ?? ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Incluye / No incluye" description="Un ítem por línea.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Incluye</label>
            <Textarea
              rows={4}
              value={form.includes.join("\n")}
              onChange={(e) => setForm({ ...form, includes: linesToArray(e.target.value) })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">No incluye</label>
            <Textarea
              rows={4}
              value={form.excludes.join("\n")}
              onChange={(e) => setForm({ ...form, excludes: linesToArray(e.target.value) })}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Precio y publicación">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Precio por persona</label>
            <Input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Estado</label>
            <Select value={form.status} onValueChange={(value) => value && setForm({ ...form, status: value as PublishStatus })}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-md border p-3">
          <span className="text-sm font-medium">Destacada en la home</span>
          <Switch checked={form.featured} onCheckedChange={(checked) => setForm({ ...form, featured: checked })} />
        </div>
      </FormSection>

      <Button type="submit" disabled={saving}>
        {saving ? "Guardando…" : submitLabel}
      </Button>
    </form>
  );
}
