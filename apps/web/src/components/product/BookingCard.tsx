"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { sendWhatsappInquiry } from "@/lib/whatsapp";

export function BookingCard({
  accommodationId,
  name,
  basePrice,
  whatsappPhone,
}: {
  accommodationId: string;
  name: string;
  basePrice: string;
  whatsappPhone: string;
}) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await sendWhatsappInquiry({
        productType: "ACCOMMODATION",
        accommodationId,
        productLabel: name,
        whatsappPhone,
        checkIn: checkIn || undefined,
        checkOut: checkOut || undefined,
        passengers: passengers ? Number(passengers) : undefined,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky top-20 space-y-4 rounded-xl border bg-card p-5 shadow-sm"
    >
      <p className="text-lg font-semibold">
        {formatPrice(basePrice)} <span className="text-sm font-normal text-muted-foreground">/ noche</span>
      </p>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">Ingreso</label>
          <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">Salida</label>
          <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={checkIn || undefined} required />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Pasajeros</label>
        <Input type="number" min={1} max={30} value={passengers} onChange={(e) => setPassengers(e.target.value)} />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={sending}>
        {sending ? "Abriendo WhatsApp…" : "Consultar disponibilidad"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Te vamos a redirigir a WhatsApp para confirmar tu consulta.
      </p>
    </form>
  );
}
