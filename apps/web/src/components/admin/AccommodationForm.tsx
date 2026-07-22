"use client";

import { CategoryAppliesTo, PublishStatus, type UpsertAccommodationInput } from "@hamashiaj/shared-types";
import { useEffect, useState } from "react";
import { CheckboxList } from "@/components/admin/CheckboxList";
import { DestinationSelect } from "@/components/admin/DestinationSelect";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { getCategories, getServices } from "@/lib/api/categories";
import type { AdminAccommodation } from "@/types/catalog";

const STATUS_LABELS: Record<string, string> = { DRAFT: "Borrador", PUBLISHED: "Publicado", HIDDEN: "Oculto" };

function toFormValues(accommodation?: AdminAccommodation): UpsertAccommodationInput {
  if (!accommodation) {
    return {
      name: "",
      basePrice: 0,
      status: PublishStatus.DRAFT,
      featured: false,
      destinationId: "",
      amenityIds: [],
    };
  }
  return {
    name: accommodation.name,
    description: accommodation.description ?? undefined,
    address: accommodation.address ?? undefined,
    lat: accommodation.lat ?? undefined,
    lng: accommodation.lng ?? undefined,
    roomCount: accommodation.roomCount ?? undefined,
    maxCapacity: accommodation.maxCapacity ?? undefined,
    checkInTime: accommodation.checkInTime ?? undefined,
    checkOutTime: accommodation.checkOutTime ?? undefined,
    policies: accommodation.policies ?? undefined,
    basePrice: Number(accommodation.basePrice),
    status: accommodation.status,
    featured: accommodation.featured,
    destinationId: accommodation.destination.id,
    categoryId: accommodation.category?.id,
    amenityIds: accommodation.amenities.map((a) => a.id),
  };
}

export function AccommodationForm({
  initial,
  onSubmit,
  submitLabel = "Guardar",
}: {
  initial?: AdminAccommodation;
  onSubmit: (input: UpsertAccommodationInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<UpsertAccommodationInput>(toFormValues(initial));
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [services, setServices] = useState<{ id: string; name: string }[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCategories(CategoryAppliesTo.ACCOMMODATION).then(setCategories);
    getServices().then(setServices);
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
            <label className="text-xs font-medium text-muted-foreground">Categoría</label>
            <Select
              value={form.categoryId ?? ""}
              onValueChange={(value) => setForm({ ...form, categoryId: value || undefined })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sin categoría" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Descripción</label>
            <Textarea
              rows={4}
              value={form.description ?? ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Dirección</label>
            <Input value={form.address ?? ""} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Latitud</label>
            <Input
              type="number"
              step="any"
              value={form.lat ?? ""}
              onChange={(e) => setForm({ ...form, lat: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Longitud</label>
            <Input
              type="number"
              step="any"
              value={form.lng ?? ""}
              onChange={(e) => setForm({ ...form, lng: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Capacidad y políticas">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Habitaciones</label>
            <Input
              type="number"
              min={0}
              value={form.roomCount ?? ""}
              onChange={(e) => setForm({ ...form, roomCount: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Capacidad máxima</label>
            <Input
              type="number"
              min={1}
              value={form.maxCapacity ?? ""}
              onChange={(e) => setForm({ ...form, maxCapacity: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Check-in</label>
            <Input
              placeholder="14:00"
              value={form.checkInTime ?? ""}
              onChange={(e) => setForm({ ...form, checkInTime: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Check-out</label>
            <Input
              placeholder="10:00"
              value={form.checkOutTime ?? ""}
              onChange={(e) => setForm({ ...form, checkOutTime: e.target.value })}
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-medium text-muted-foreground">Políticas</label>
            <Textarea
              rows={3}
              value={form.policies ?? ""}
              onChange={(e) => setForm({ ...form, policies: e.target.value })}
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Servicios">
        <CheckboxList
          options={services}
          selectedIds={form.amenityIds}
          onChange={(amenityIds) => setForm({ ...form, amenityIds })}
          emptyLabel="Todavía no hay servicios cargados en Categorías y servicios."
        />
      </FormSection>

      <FormSection title="Precio y publicación">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Precio base por noche</label>
            <Input
              type="number"
              min={0}
              value={form.basePrice}
              onChange={(e) => setForm({ ...form, basePrice: Number(e.target.value) })}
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
