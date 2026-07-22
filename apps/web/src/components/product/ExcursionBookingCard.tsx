"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { sendWhatsappInquiry } from "@/lib/whatsapp";

export function ExcursionBookingCard({
  excursionId,
  name,
  price,
  whatsappPhone,
}: {
  excursionId: string;
  name: string;
  price: string;
  whatsappPhone: string;
}) {
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await sendWhatsappInquiry({
        productType: "EXCURSION",
        excursionId,
        productLabel: name,
        whatsappPhone,
        checkIn: date || undefined,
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

      <div className="space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Fecha</label>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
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
