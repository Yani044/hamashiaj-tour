"use client";

import { useRouter } from "next/navigation";
import { AccommodationForm } from "@/components/admin/AccommodationForm";
import { adminCreateAccommodation } from "@/lib/api/accommodations";

export default function NewAccommodationPage() {
  const router = useRouter();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Nuevo alojamiento</h1>
      <p className="text-sm text-muted-foreground">
        Guardá los datos generales primero; después vas a poder cargar imágenes, temporadas y el
        calendario de disponibilidad.
      </p>
      <AccommodationForm
        submitLabel="Crear y continuar"
        onSubmit={async (input) => {
          const created = await adminCreateAccommodation(input);
          router.push(`/admin/alojamientos/${created.id}`);
        }}
      />
    </div>
  );
}
