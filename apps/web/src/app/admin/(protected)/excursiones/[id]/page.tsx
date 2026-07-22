"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarManager } from "@/components/admin/CalendarManager";
import { ExcursionForm } from "@/components/admin/ExcursionForm";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  adminGetExcursion,
  adminListExcursionCalendarDays,
  adminRemoveExcursionCalendarDay,
  adminUpdateExcursion,
  adminUpsertExcursionCalendarDay,
} from "@/lib/api/excursions";
import type { AdminExcursion, CalendarDay } from "@/types/catalog";

export default function EditExcursionPage() {
  const params = useParams<{ id: string }>();
  const [excursion, setExcursion] = useState<AdminExcursion | null>(null);
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    adminGetExcursion(params.id).then(setExcursion);
    adminListExcursionCalendarDays(params.id).then(setCalendarDays);
  }, [params.id]);

  if (!excursion) {
    return <p className="text-sm text-muted-foreground">Cargando…</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-semibold">{excursion.name}</h1>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="imagenes">Imágenes</TabsTrigger>
          <TabsTrigger value="calendario">Calendario</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-4">
          {saved && <p className="mb-4 text-sm text-primary">Cambios guardados.</p>}
          <ExcursionForm
            initial={excursion}
            onSubmit={async (input) => {
              const updated = await adminUpdateExcursion(excursion.id, input);
              setExcursion(updated);
              setSaved(true);
            }}
          />
        </TabsContent>

        <TabsContent value="imagenes" className="mt-4">
          <ImageUploader
            images={excursion.images}
            fkField="excursionId"
            productId={excursion.id}
            onChange={(images) => setExcursion({ ...excursion, images })}
          />
        </TabsContent>

        <TabsContent value="calendario" className="mt-4">
          <CalendarManager
            days={calendarDays}
            onUpsert={async (input) => {
              const day = await adminUpsertExcursionCalendarDay(excursion.id, input);
              setCalendarDays((prev) => [...prev.filter((d) => d.date.slice(0, 10) !== input.date), day]);
            }}
            onRemove={async (dayId) => {
              await adminRemoveExcursionCalendarDay(excursion.id, dayId);
              setCalendarDays((prev) => prev.filter((d) => d.id !== dayId));
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
