"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/admin/DataTable";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { adminListInquiries, adminUpdateInquiryStatus, type Inquiry } from "@/lib/api/inquiries";
import { formatDate } from "@/lib/format";

const PRODUCT_TYPE_LABELS: Record<string, string> = {
  ACCOMMODATION: "Alojamiento",
  EXCURSION: "Excursión",
  GROUP_TRIP: "Viaje grupal",
  PACKAGE: "Paquete",
};

const STATUS_TABS = [
  { value: "ALL", label: "Todas" },
  { value: "NEW", label: "Nuevas" },
  { value: "CONTACTED", label: "Contactadas" },
  { value: "CLOSED", label: "Cerradas" },
];

export default function AdminInquiriesPage() {
  const [status, setStatus] = useState("ALL");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Inquiry | null>(null);

  function load() {
    setLoading(true);
    adminListInquiries({ status: status === "ALL" ? undefined : status, page: 1, pageSize: 50 })
      .then((result) => setInquiries(result.items))
      .finally(() => setLoading(false));
  }

  useEffect(load, [status]);

  async function handleStatusChange(inquiry: Inquiry, next: Inquiry["status"]) {
    setInquiries((prev) => prev.map((item) => (item.id === inquiry.id ? { ...item, status: next } : item)));
    await adminUpdateInquiryStatus(inquiry.id, next);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Consultas recibidas</h1>

      <Tabs value={status} onValueChange={(value) => value && setStatus(value)}>
        <TabsList>
          {STATUS_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <DataTable
        rows={inquiries}
        rowKey={(row) => row.id}
        emptyLabel={loading ? "Cargando…" : "No hay consultas en esta categoría."}
        columns={[
          { header: "Fecha", cell: (row) => formatDate(row.createdAt.slice(0, 10)) },
          {
            header: "Producto",
            cell: (row) => (
              <button className="text-left hover:underline" onClick={() => setSelected(row)}>
                <p className="font-medium">{row.productLabel}</p>
                <Badge variant="outline" className="mt-1">
                  {PRODUCT_TYPE_LABELS[row.productType] ?? row.productType}
                </Badge>
              </button>
            ),
          },
          { header: "Cliente", cell: (row) => row.customerName ?? "—" },
          {
            header: "Fechas",
            cell: (row) =>
              row.checkIn ? `${formatDate(row.checkIn.slice(0, 10))}${row.checkOut ? ` – ${formatDate(row.checkOut.slice(0, 10))}` : ""}` : "—",
          },
          { header: "Pasajeros", cell: (row) => row.passengers ?? "—" },
          {
            header: "Estado",
            cell: (row) => (
              <Select value={row.status} onValueChange={(value) => value && handleStatusChange(row, value as Inquiry["status"])}>
                <SelectTrigger size="sm" className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NEW">Nueva</SelectItem>
                  <SelectItem value="CONTACTED">Contactada</SelectItem>
                  <SelectItem value="CLOSED">Cerrada</SelectItem>
                </SelectContent>
              </Select>
            ),
          },
        ]}
      />

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{selected?.productLabel}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <StatusBadge status={selected.status} />
                <Badge variant="outline">{PRODUCT_TYPE_LABELS[selected.productType] ?? selected.productType}</Badge>
              </div>
              {selected.customerName && (
                <p>
                  <span className="text-muted-foreground">Cliente:</span> {selected.customerName}
                </p>
              )}
              {selected.customerPhone && (
                <p>
                  <span className="text-muted-foreground">Teléfono:</span> {selected.customerPhone}
                </p>
              )}
              {selected.checkIn && (
                <p>
                  <span className="text-muted-foreground">Ingreso:</span> {formatDate(selected.checkIn.slice(0, 10))}
                </p>
              )}
              {selected.checkOut && (
                <p>
                  <span className="text-muted-foreground">Salida:</span> {formatDate(selected.checkOut.slice(0, 10))}
                </p>
              )}
              {selected.passengers && (
                <p>
                  <span className="text-muted-foreground">Pasajeros:</span> {selected.passengers}
                </p>
              )}
              <div className="rounded-md border bg-muted/30 p-3 whitespace-pre-line">{selected.message}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
