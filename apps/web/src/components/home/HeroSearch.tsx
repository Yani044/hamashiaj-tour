"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Destination } from "@/types/catalog";

export function HeroSearch({ destinations }: { destinations: Destination[] }) {
  const router = useRouter();
  const [destinationSlug, setDestinationSlug] = useState<string>("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [passengers, setPassengers] = useState("2");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destinationSlug) params.set("destinationSlug", destinationSlug);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (passengers) params.set("passengers", passengers);
    router.push(`/buscar?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl border bg-card p-4 shadow-lg sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto] lg:items-end"
    >
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">Destino</label>
        <Select value={destinationSlug} onValueChange={(value) => setDestinationSlug(value ?? "")}>
          <SelectTrigger>
            <SelectValue placeholder="¿A dónde vas?" />
          </SelectTrigger>
          <SelectContent>
            {destinations.map((destination) => (
              <SelectItem key={destination.id} value={destination.slug}>
                {destination.name}, {destination.country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">Ingreso</label>
        <Input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">Egreso</label>
        <Input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={checkIn || undefined} />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">Pasajeros</label>
        <Input type="number" min={1} max={30} value={passengers} onChange={(e) => setPassengers(e.target.value)} />
      </div>

      <Button type="submit" size="lg" className="gap-2">
        <Search className="size-4" />
        Buscar
      </Button>
    </form>
  );
}
