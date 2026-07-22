"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { GroupTripForm } from "@/components/admin/GroupTripForm";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ItineraryManager } from "@/components/admin/ItineraryManager";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adminAddGroupTripItineraryDay,
  adminGetGroupTrip,
  adminListGroupTripItinerary,
  adminRemoveGroupTripItineraryDay,
  adminUpdateGroupTrip,
} from "@/lib/api/group-trips";
import type { AdminGroupTrip, ItineraryDay } from "@/types/catalog";

export default function EditGroupTripPage() {
  const params = useParams<{ id: string }>();
  const [groupTrip, setGroupTrip] = useState<AdminGroupTrip | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    adminGetGroupTrip(params.id).then(setGroupTrip);
    adminListGroupTripItinerary(params.id).then(setItinerary);
  }, [params.id]);

  if (!groupTrip) {
    return <p className="text-sm text-muted-foreground">Cargando…</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">{groupTrip.name}</h1>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="imagenes">Imágenes</TabsTrigger>
          <TabsTrigger value="itinerario">Itinerario</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          {saved && <p className="mb-4 text-sm text-primary">Cambios guardados.</p>}
          <GroupTripForm
            initial={groupTrip}
            onSubmit={async (input) => {
              const updated = await adminUpdateGroupTrip(groupTrip.id, input);
              setGroupTrip(updated);
              setSaved(true);
            }}
          />
        </TabsContent>

        <TabsContent value="imagenes" className="mt-4">
          <ImageUploader
            images={groupTrip.images}
            fkField="groupTripId"
            productId={groupTrip.id}
            onChange={(images) => setGroupTrip({ ...groupTrip, images })}
          />
        </TabsContent>

        <TabsContent value="itinerario" className="mt-4">
          <ItineraryManager
            days={itinerary}
            onAdd={async (input) => {
              const day = await adminAddGroupTripItineraryDay(groupTrip.id, input);
              setItinerary((prev) => [...prev, day]);
            }}
            onRemove={async (dayId) => {
              await adminRemoveGroupTripItineraryDay(groupTrip.id, dayId);
              setItinerary((prev) => prev.filter((d) => d.id !== dayId));
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
