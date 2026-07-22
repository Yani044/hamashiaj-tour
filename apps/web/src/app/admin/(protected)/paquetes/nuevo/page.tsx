"use client";

import { useRouter } from "next/navigation";
import { PackageForm } from "@/components/admin/PackageForm";
import { adminCreatePackage } from "@/lib/api/packages";

export default function NewPackagePage() {
  const router = useRouter();

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">Nuevo paquete</h1>
      <p className="text-sm text-muted-foreground">
        Guardá los datos generales primero; después vas a poder cargar imágenes y el itinerario
        día por día.
      </p>
      <PackageForm
        submitLabel="Crear y continuar"
        onSubmit={async (input) => {
          const created = await adminCreatePackage(input);
          router.push(`/admin/paquetes/${created.id}`);
        }}
      />
    </div>
  );
}
