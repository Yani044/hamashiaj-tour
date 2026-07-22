"use client";

import { ProductType, type UpsertPromotionInput } from "@hamashiaj/shared-types";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { RowActionsMenu } from "@/components/admin/RowActionsMenu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { adminListAccommodations } from "@/lib/api/accommodations";
import { adminListExcursions } from "@/lib/api/excursions";
import { adminListGroupTrips } from "@/lib/api/group-trips";
import { adminListPackages } from "@/lib/api/packages";
import { adminCreatePromotion, adminDeletePromotion, adminListPromotions, adminUpdatePromotion } from "@/lib/api/promotions";
import { formatDate } from "@/lib/format";
import type { Promotion } from "@/types/catalog";

const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  ACCOMMODATION: "Alojamiento",
  EXCURSION: "Excursión",
  GROUP_TRIP: "Viaje grupal",
  PACKAGE: "Paquete",
};

interface FormState {
  title: string;
  description: string;
  discountLabel: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  active: boolean;
  productType: ProductType;
  productId: string;
}

const EMPTY_FORM: FormState = {
  title: "",
  description: "",
  discountLabel: "",
  imageUrl: "",
  startDate: "",
  endDate: "",
  active: true,
  productType: ProductType.ACCOMMODATION,
  productId: "",
};

function productLink(promotion: Promotion) {
  return promotion.accommodation ?? promotion.excursion ?? promotion.groupTrip ?? promotion.package;
}

function promotionProductType(promotion: Promotion): ProductType {
  if (promotion.accommodationId) return ProductType.ACCOMMODATION;
  if (promotion.excursionId) return ProductType.EXCURSION;
  if (promotion.groupTripId) return ProductType.GROUP_TRIP;
  return ProductType.PACKAGE;
}

function promotionProductId(promotion: Promotion): string {
  return promotion.accommodationId ?? promotion.excursionId ?? promotion.groupTripId ?? promotion.packageId ?? "";
}

async function loadProductOptions(type: ProductType): Promise<{ id: string; name: string }[]> {
  const page = { page: 1, pageSize: 100 };
  switch (type) {
    case ProductType.ACCOMMODATION:
      return (await adminListAccommodations(page)).items;
    case ProductType.EXCURSION:
      return (await adminListExcursions(page)).items;
    case ProductType.GROUP_TRIP:
      return (await adminListGroupTrips(page)).items;
    case ProductType.PACKAGE:
      return (await adminListPackages(page)).items;
  }
}

export default function AdminPromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Promotion | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [productOptions, setProductOptions] = useState<{ id: string; name: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Promotion | null>(null);

  function load() {
    setLoading(true);
    adminListPromotions()
      .then(setPromotions)
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  useEffect(() => {
    loadProductOptions(form.productType).then(setProductOptions);
  }, [form.productType]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  }

  function openEdit(promotion: Promotion) {
    setEditing(promotion);
    setForm({
      title: promotion.title,
      description: promotion.description ?? "",
      discountLabel: promotion.discountLabel ?? "",
      imageUrl: promotion.imageUrl ?? "",
      startDate: promotion.startDate.slice(0, 10),
      endDate: promotion.endDate.slice(0, 10),
      active: promotion.active,
      productType: promotionProductType(promotion),
      productId: promotionProductId(promotion),
    });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const input: UpsertPromotionInput = {
        title: form.title,
        description: form.description || undefined,
        discountLabel: form.discountLabel || undefined,
        imageUrl: form.imageUrl || undefined,
        startDate: form.startDate,
        endDate: form.endDate,
        active: form.active,
        accommodationId: form.productType === ProductType.ACCOMMODATION ? form.productId : undefined,
        excursionId: form.productType === ProductType.EXCURSION ? form.productId : undefined,
        groupTripId: form.productType === ProductType.GROUP_TRIP ? form.productId : undefined,
        packageId: form.productType === ProductType.PACKAGE ? form.productId : undefined,
      };
      if (editing) await adminUpdatePromotion(editing.id, input);
      else await adminCreatePromotion(input);
      setDialogOpen(false);
      load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Promociones</h1>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="size-4" />
          Nueva promoción
        </Button>
      </div>

      <DataTable
        rows={promotions}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay promociones cargadas."}
        columns={[
          { header: "Título", cell: (row) => row.title },
          { header: "Producto", cell: (row) => productLink(row)?.name ?? "—" },
          { header: "Vigencia", cell: (row) => `${formatDate(row.startDate.slice(0, 10))} – ${formatDate(row.endDate.slice(0, 10))}` },
          {
            header: "Estado",
            cell: (row) => (row.active ? <Badge>Activa</Badge> : <Badge variant="secondary">Inactiva</Badge>),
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
            <DialogTitle>{editing ? "Editar promoción" : "Nueva promoción"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Título</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Descripción</label>
              <Textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Etiqueta de descuento</label>
                <Input
                  placeholder="20% OFF"
                  value={form.discountLabel}
                  onChange={(e) => setForm({ ...form, discountLabel: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">URL de imagen</label>
                <Input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Desde</label>
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Hasta</label>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Tipo de producto</label>
                <Select
                  value={form.productType}
                  onValueChange={(value) =>
                    value && setForm({ ...form, productType: value as ProductType, productId: "" })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(PRODUCT_TYPE_LABELS).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Producto</label>
                <Select value={form.productId} onValueChange={(value) => value && setForm({ ...form, productId: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Seleccioná un producto" />
                  </SelectTrigger>
                  <SelectContent>
                    {productOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-md border p-3">
              <span className="text-sm font-medium">Activa</span>
              <Switch checked={form.active} onCheckedChange={(checked) => setForm({ ...form, active: checked })} />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving || !form.productId}>
                {saving ? "Guardando…" : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`¿Eliminar "${deleteTarget?.title}"?`}
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeletePromotion(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}
