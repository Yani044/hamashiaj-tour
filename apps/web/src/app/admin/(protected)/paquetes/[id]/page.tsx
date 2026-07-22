"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ItineraryManager } from "@/components/admin/ItineraryManager";
import { PackageForm } from "@/components/admin/PackageForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adminAddPackageItineraryDay,
  adminGetPackage,
  adminListPackageItinerary,
  adminRemovePackageItineraryDay,
  adminUpdatePackage,
} from "@/lib/api/packages";
import type { AdminPackage, ItineraryDay } from "@/types/catalog";

export default function EditPackagePage() {
  const params = useParams<{ id: string }>();
  const [pkg, setPkg] = useState<AdminPackage | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    adminGetPackage(params.id).then(setPkg);
    adminListPackageItinerary(params.id).then(setItinerary);
  }, [params.id]);

  if (!pkg) {
    return <p className="text-sm text-muted-foreground">Cargando…</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">{pkg.name}</h1>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="imagenes">Imágenes</TabsTrigger>
          <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          {saved && <p className="mb-4 text-sm text-primary">Cambios guardados.</p>}
          <PackageForm
            initial={pkg}
            onSubmit={async (input) => {
              const updated = await adminUpdatePackage(pkg.id, input);
              setPkg(updated);
              setSaved(true);
            }}
          />
        </TabsContent>

        <TabsContent value="imagenes" className="mt-4">
          <ImageUploader
            images={pkg.images}
            fkField="packageId"
            productId={pkg.id}
            onChange={(images) => setPkg({ ...pkg, images })}
          />
        </TabsContent>

        <TabsContent value="itinerario" className="mt-4">
          <ItineraryManager
            days={itinerary}
            onAdd={async (input) => {
              const day = await adminAddPackageItineraryDay(pkg.id, input);
              setItinerary((prev) => [...prev, day]);
            }}
            onRemove={async (dayId) => {
              await adminRemovePackageItineraryDay(pkg.id, dayId);
              setItinerary((prev) => prev.filter((d) => d.id !== dayId));
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
