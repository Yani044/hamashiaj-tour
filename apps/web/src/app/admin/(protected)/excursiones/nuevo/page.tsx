"use client";

import { useRouter } from "next/navigation";
import { ExcursionForm } from "@/components/admin/ExcursionForm";
import { adminCreateExcursion } from "@/lib/api/excursions";

export default function NewExcursionPage() {
  const router = useRouter();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Nueva excursión</h1>
      <p className="text-sm text-muted-foreground">
        Guardá los datos generales primero; después vas a poder cargar imágenes y el calendario de
        fechas de salida.
      </p>
      <ExcursionForm
        submitLabel="Crear y continuar"
        onSubmit={async (input) => {
          const created = await adminCreateExcursion(input);
          router.push(`/admin/excursiones/${created.id}`);
        }}
      />
    </div>
  );
}
