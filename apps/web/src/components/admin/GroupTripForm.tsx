"use client";

import { GroupTripStatus, type UpsertGroupTripInput } from "@hamashiaj/shared-types";
import { useState } from "react";
import { DestinationSelect } from "@/components/admin/DestinationSelect";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { AdminGroupTrip } from "@/types/catalog";

const STATUS_LABELS: Record<string, string> = { OPEN: "Abierto", FULL: "Completo", CLOSED: "Cerrado" };

function toFormValues(groupTrip?: AdminGroupTrip): UpsertGroupTripInput {
  if (!groupTrip) {
    return {
      name: "",
      availableSlots: 0,
      departureDate: "",
      returnDate: "",
      price: 0,
      status: GroupTripStatus.OPEN,
      featured: false,
      destinationId: "",
    };
  }
  return {
    name: groupTrip.name,
    minPax: groupTrip.minPax ?? undefined,
    maxPax: groupTrip.maxPax ?? undefined,
    availableSlots: groupTrip.availableSlots,
    departureDate: groupTrip.departureDate.slice(0, 10),
    returnDate: groupTrip.returnDate.slice(0, 10),
    hotelInfo: groupTrip.hotelInfo ?? undefined,
    transportInfo: groupTrip.transportInfo ?? undefined,
    coordinatorName: groupTrip.coordinatorName ?? undefined,
    price: Number(groupTrip.price),
    status: groupTrip.status,
    featured: groupTrip.featured,
    destinationId: groupTrip.destination.id,
  };
}

export function GroupTripForm({
  initial,
  onSubmit,
  submitLabel = "Guardar",
}: {
  initial?: AdminGroupTrip;
  onSubmit: (input: UpsertGroupTripInput) => Promise<void>;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<UpsertGroupTripInput>(toFormValues(initial));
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
            <label className="text-xs font-medium text-muted-foreground">Coordinador/a</label>
            <Input
              value={form.coordinatorName ?? ""}
              onChange={(e) => setForm({ ...form, coordinatorName: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Fecha de salida</label>
            <Input
              type="date"
              value={form.departureDate}
              onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Fecha de regreso</label>
            <Input
              type="date"
              value={form.returnDate}
              onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
              required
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
        </div>
      </FormSection>

      <FormSection title="Cupos">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Mínimo de pasajeros</label>
            <Input
              type="number"
              min={1}
              value={form.minPax ?? ""}
              onChange={(e) => setForm({ ...form, minPax: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Máximo de pasajeros</label>
            <Input
              type="number"
              min={1}
              value={form.maxPax ?? ""}
              onChange={(e) => setForm({ ...form, maxPax: e.target.value ? Number(e.target.value) : undefined })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Cupos disponibles</label>
            <Input
              type="number"
              min={0}
              value={form.availableSlots}
              onChange={(e) => setForm({ ...form, availableSlots: Number(e.target.value) })}
              required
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
            <Select
              value={form.status}
              onValueChange={(value) => value && setForm({ ...form, status: value as GroupTripStatus })}
            >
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
