"use client";

import { useEffect, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getDestinations } from "@/lib/api/destinations";
import type { Destination } from "@/types/catalog";

export function DestinationSelect({
  value,
  onChange,
  required,
}: {
  value: string | undefined;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    getDestinations(false).then(setDestinations);
  }, []);

  return (
    <Select value={value} onValueChange={(v) => v && onChange(v)}>
      <SelectTrigger className="w-full" aria-required={required}>
        <SelectValue placeholder="Seleccioná un destino" />
      </SelectTrigger>
      <SelectContent>
        {destinations.map((destination) => (
          <SelectItem key={destination.id} value={destination.id}>
            {destination.name}, {destination.country}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
