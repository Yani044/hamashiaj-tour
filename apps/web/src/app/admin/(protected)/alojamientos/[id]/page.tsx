"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AccommodationForm } from "@/components/admin/AccommodationForm";
import { CalendarManager } from "@/components/admin/CalendarManager";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SeasonsManager } from "@/components/admin/SeasonsManager";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adminAddSeason,
  adminGetAccommodation,
  adminListCalendarDays,
  adminListSeasons,
  adminRemoveCalendarDay,
  adminRemoveSeason,
  adminUpdateAccommodation,
  adminUpsertCalendarDay,
} from "@/lib/api/accommodations";
import type { AdminAccommodation, CalendarDay, Season } from "@/types/catalog";

export default function EditAccommodationPage() {
  const params = useParams<{ id: string }>();
  const [accommodation, setAccommodation] = useState<AdminAccommodation | null>(null);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    adminGetAccommodation(params.id).then(setAccommodation);
    adminListSeasons(params.id).then(setSeasons);
    adminListCalendarDays(params.id).then(setCalendarDays);
  }, [params.id]);

  if (!accommodation) {
    return <p className="text-sm text-muted-foreground">Cargando…</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">{accommodation.name}</h1>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="imagenes">Imágenes</TabsTrigger>
          <TabsTrigger value="temporadas">Temporadas</TabsTrigger>
          <TabsTrigger value="calendario">Calendario</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          {saved && <p className="mb-4 text-sm text-primary">Cambios guardados.</p>}
          <AccommodationForm
            initial={accommodation}
            onSubmit={async (input) => {
              const updated = await adminUpdateAccommodation(accommodation.id, input);
              setAccommodation(updated);
              setSaved(true);
            }}
          />
        </TabsContent>

        <TabsContent value="imagenes" className="mt-4">
          <ImageUploader
            images={accommodation.images}
            fkField="accommodationId"
            productId={accommodation.id}
            onChange={(images) => setAccommodation({ ...accommodation, images })}
          />
        </TabsContent>

        <TabsContent value="temporadas" className="mt-4">
          <SeasonsManager
            seasons={seasons}
            onAdd={async (input) => {
              const season = await adminAddSeason(accommodation.id, input);
              setSeasons((prev) => [...prev, season]);
            }}
            onRemove={async (seasonId) => {
              await adminRemoveSeason(accommodation.id, seasonId);
              setSeasons((prev) => prev.filter((s) => s.id !== seasonId));
            }}
          />
        </TabsContent>

        <TabsContent value="calendario" className="mt-4">
          <CalendarManager
            days={calendarDays}
            onUpsert={async (input) => {
              const day = await adminUpsertCalendarDay(accommodation.id, input);
              setCalendarDays((prev) => [...prev.filter((d) => d.date.slice(0, 10) !== input.date), day]);
            }}
            onRemove={async (dayId) => {
              await adminRemoveCalendarDay(accommodation.id, dayId);
              setCalendarDays((prev) => prev.filter((d) => d.id !== dayId));
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
