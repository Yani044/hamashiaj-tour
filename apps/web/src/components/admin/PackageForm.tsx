"use client";

import { PublishStatus, type UpsertPackageInput } from "@hamashiaj/shared-types";
import { useEffect, useState } from "react";
import { CheckboxList } from "@/components/admin/CheckboxList";
import { DestinationSelect } from "@/components/admin/DestinationSelect";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { adminListExcursions } from "@/lib/api/excursions";
import type { AdminPackage } from "@/types/catalog";

const STATUS_LABELS: Record<string, string> = { DRAFT: "Borrador", PUBLISHED: "Publicado", HIDDEN: "Oculto" };

function linesToArray(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function toFormValues(pkg?: AdminPackage): UpsertPackageInput {
  if (!pkg) {
    return {
      name: "",
      isInternational: false,
      servicesIncluded: [],
      price: 0,
      status: PublishStatus.DRAFT,
      featured: false,
      destinationId: "",
      includedExcursionIds: [],
    };
  }
  return {
    name: pkg.name,
    isInternational: pkg.isInternational,
    hotelInfo: pkg.hotelInfo ?? undefined,
    transportInfo: pkg.transportInfo ?? undefined,
    duration: pkg.duration ?? undefined,
    servicesIncluded: pkg.servicesIncluded,
    requiredDocs: pkg.requiredDocs ?? undefined,
    price: Number(pkg.price),
    status: pkg.status,
    featured: pkg.featured,
    destinationId: pkg.destination.id,
    includedExcursionIds: pkg.includedExcursions.map((e) => e.id),
  };
}

export function PackageForm({
  initial,
  onSubmit,
  submitLabel = "Guardar",
}: {
  initial?: AdminPackage;
  onSubmit: (input: UpsertPackageInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<UpsertPackageInput>(toFormValues(initial));
  const [excursions, setExcursions] = useState<{ id: string; name: string }[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminListExcursions({ page: 1, pageSize: 100 }).then((result) => setExcursions(result.items));
  }, []);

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
              placeholder="7 noches"
              value={form.duration ?? ""}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Hotel</label>
            <Input value={form.hotelInfo ?? ""} onChange={(e) => setForm({ ...form, hotelInfo: e.target.value })} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Transporte</label>
            <Input
              value={form.transportInfo ?? ""}
              onChange={(e) => setForm({ ...form, transportInfo: e.target.value })}
            />
          </div>
          <div className="flex items-center justify-between rounded-md border p-3 sm:col-span-2">
            <span className="text-sm font-medium">Paquete internacional</span>
            <Switch
              checked={form.isInternational}
              onCheckedChange={(checked) => setForm({ ...form, isInternational: checked })}
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Documentación requerida</label>
            <Textarea
              rows={3}
              value={form.requiredDocs ?? ""}
              onChange={(e) => setForm({ ...form, requiredDocs: e.target.value })}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Servicios incluidos" description="Un ítem por línea.">
        <Textarea
          rows={4}
          value={form.servicesIncluded.join("\n")}
          onChange={(e) => setForm({ ...form, servicesIncluded: linesToArray(e.target.value) })}
        />
      </FormSection>

      <FormSection title="Excursiones incluidas">
        <CheckboxList
          options={excursions}
          selectedIds={form.includedExcursionIds}
          onChange={(includedExcursionIds) => setForm({ ...form, includedExcursionIds })}
          emptyLabel="Todavía no hay excursiones cargadas."
        />
      </FormSection>

      <FormSection title="Precio y publicación">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Precio</label>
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
          <span className="text-sm font-medium">Destacado en la home</span>
          <Switch checked={form.featured} onCheckedChange={(checked) => setForm({ ...form, featured: checked })} />
        </div>
      </FormSection>

      <Button type="submit" disabled={saving}>
        {saving ? "Guardando…" : submitLabel}
      </Button>
    </form>
  );
}
