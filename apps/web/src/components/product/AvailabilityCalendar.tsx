"use client";

import { cn } from "@/lib/utils";
import type { CalendarDay } from "@/types/catalog";

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function AvailabilityCalendar({ calendarDays }: { calendarDays: CalendarDay[] }) {
  const statusByDate = new Map(calendarDays.map((day) => [day.date.slice(0, 10), day.status]));
  const today = new Date();
  const days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    return date;
  });

  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-10">
        {days.map((date) => {
          const key = toDateKey(date);
          const status = statusByDate.get(key) ?? "AVAILABLE";
          return (
            <div
              key={key}
              title={date.toLocaleDateString("es-AR")}
              className={cn(
                "flex aspect-square items-center justify-center rounded-md text-xs",
                status === "AVAILABLE" && "bg-primary/10 text-foreground",
                status === "BOOKED" && "bg-muted text-muted-foreground line-through",
                status === "BLOCKED" && "bg-destructive/10 text-destructive",
              )}
            >
              {date.getDate()}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-primary/10" /> Disponible
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-muted" /> Ocupado
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-destructive/10" /> Bloqueado
        </span>
      </div>
    </div>
  );
}
