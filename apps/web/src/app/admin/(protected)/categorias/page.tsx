"use client";

import { CategoryAppliesTo, type UpsertCategoryInput, type UpsertServiceInput } from "@hamashiaj/shared-types";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable } from "@/components/admin/DataTable";
import { RowActionsMenu } from "@/components/admin/RowActionsMenu";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adminCreateCategory,
  adminCreateService,
  adminDeleteCategory,
  adminDeleteService,
  adminUpdateCategory,
  adminUpdateService,
  getCategories,
  getServices,
} from "@/lib/api/categories";
import type { Category, Service } from "@/types/catalog";

const APPLIES_TO_LABELS: Record<string, string> = {
  ACCOMMODATION: "Alojamientos",
  EXCURSION: "Excursiones",
  GROUP_TRIP: "Viajes grupales",
  PACKAGE: "Paquetes",
};

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Categorías y servicios</h1>
      <Tabs defaultValue="categorias">
        <TabsList>
          <TabsTrigger value="categorias">Categorías</TabsTrigger>
          <TabsTrigger value="servicios">Servicios</TabsTrigger>
        </TabsList>
        <TabsContent value="categorias" className="mt-4">
          <CategoriesTab />
        </TabsContent>
        <TabsContent value="servicios" className="mt-4">
          <ServicesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<UpsertCategoryInput>({ name: "", appliesTo: CategoryAppliesTo.ACCOMMODATION });
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  function load() {
    setLoading(true);
    getCategories()
      .then(setCategories)
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  function openCreate() {
    setEditing(null);
    setForm({ name: "", appliesTo: CategoryAppliesTo.ACCOMMODATION });
    setDialogOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setForm({ name: category.name, appliesTo: category.appliesTo as CategoryAppliesTo });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await adminUpdateCategory(editing.id, form);
      else await adminCreateCategory(form);
      setDialogOpen(false);
      load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate} className="gap-2">
          <Plus className="size-4" />
          Nueva categoría
        </Button>
      </div>

      <DataTable
        rows={categories}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay categorías."}
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "Aplica a", cell: (row) => APPLIES_TO_LABELS[row.appliesTo] ?? row.appliesTo },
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Editar categoría" : "Nueva categoría"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Nombre</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Aplica a</label>
              <Select
                value={form.appliesTo}
                onValueChange={(value) => value && setForm({ ...form, appliesTo: value as CategoryAppliesTo })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(APPLIES_TO_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeleteCategory(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}

function ServicesTab() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<UpsertServiceInput>({ name: "" });
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);

  function load() {
    setLoading(true);
    getServices()
      .then(setServices)
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  function openCreate() {
    setEditing(null);
    setForm({ name: "" });
    setDialogOpen(true);
  }

  function openEdit(service: Service) {
    setEditing(service);
    setForm({ name: service.name, icon: service.icon ?? undefined });
    setDialogOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await adminUpdateService(editing.id, form);
      else await adminCreateService(form);
      setDialogOpen(false);
      load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate} className="gap-2">
          <Plus className="size-4" />
          Nuevo servicio
        </Button>
      </div>

      <DataTable
        rows={services}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "Todavía no hay servicios."}
        columns={[
          { header: "Nombre", cell: (row) => row.name },
          { header: "Ícono", cell: (row) => row.icon ?? "—" },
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Editar servicio" : "Nuevo servicio"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Nombre</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Ícono (opcional)</label>
              <Input value={form.icon ?? ""} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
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
        destructive
        confirmLabel="Eliminar"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await adminDeleteService(deleteTarget.id);
          load();
        }}
      />
    </div>
  );
}
