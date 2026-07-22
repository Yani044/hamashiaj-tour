import type { ItineraryDay } from "@/types/catalog";

export function ItineraryList({ days }: { days: ItineraryDay[] }) {
  if (days.length === 0) return null;
  const sorted = [...days].sort((a, b) => a.dayNumber - b.dayNumber);

  return (
    <div>
      <h2 className="text-xl font-semibold">Itinerario</h2>
      <ol className="mt-3 space-y-4">
        {sorted.map((day) => (
          <li key={day.id} className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold">
              {day.dayNumber}
            </div>
            <div>
              <p className="font-medium">{day.title}</p>
              {day.description && <p className="mt-1 text-sm text-muted-foreground">{day.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
