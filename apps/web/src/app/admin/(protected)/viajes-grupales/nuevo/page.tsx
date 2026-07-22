"use client";

import { useRouter } from "next/navigation";
import { GroupTripForm } from "@/components/admin/GroupTripForm";
import { adminCreateGroupTrip } from "@/lib/api/group-trips";

export default function NewGroupTripPage() {
  const router = useRouter();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Nuevo viaje grupal</h1>
      <p className="text-sm text-muted-foreground">
        Guardá los datos generales primero; después vas a poder cargar imágenes y el itinerario
        día por día.
      </p>
      <GroupTripForm
        submitLabel="Crear y continuar"
        onSubmit={async (input) => {
          const created = await adminCreateGroupTrip(input);
          router.push(`/admin/viajes-grupales/${created.id}`);
        }}
      />
    </div>
  );
}
