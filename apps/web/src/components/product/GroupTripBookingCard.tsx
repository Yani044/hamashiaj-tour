"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate, formatPrice } from "@/lib/format";
import { sendWhatsappInquiry } from "@/lib/whatsapp";

export function GroupTripBookingCard({
  groupTripId,
  name,
  price,
  departureDate,
  returnDate,
  availableSlots,
  whatsappPhone,
}: {
  groupTripId: string;
  name: string;
  price: string;
  departureDate: string;
  returnDate: string;
  availableSlots: number;
  whatsappPhone: string;
}) {
  const [passengers, setPassengers] = useState("2");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await sendWhatsappInquiry({
        productType: "GROUP_TRIP",
        groupTripId,
        productLabel: name,
        whatsappPhone,
        checkIn: departureDate.slice(0, 10),
        checkOut: returnDate.slice(0, 10),
        passengers: passengers ? Number(passengers) : undefined,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="sticky top-20 space-y-4 rounded-xl border bg-card p-5 shadow-sm">
      <p className="text-lg font-semibold">
        {formatPrice(price)} <span className="text-sm font-normal text-muted-foreground">/ persona</span>
      </p>

      <div className="space-y-1 text-sm">
        <p>
          <span className="text-muted-foreground">Salida:</span> {formatDate(departureDate.slice(0, 10))}
        </p>
        <p>
          <span className="text-muted-foreground">Regreso:</span> {formatDate(returnDate.slice(0, 10))}
        </p>
        <p className="text-muted-foreground">{availableSlots} cupos disponibles</p>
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
