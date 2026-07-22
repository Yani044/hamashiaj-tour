import type { PaginatedResult } from "@hamashiaj/shared-types";
import { AccommodationCard } from "@/components/product/AccommodationCard";
import { FiltersPanel } from "@/components/search/FiltersPanel";
import { Pagination } from "@/components/shared/Pagination";
import { searchAccommodations } from "@/lib/api/accommodations";
import type { AccommodationSummary } from "@/types/catalog";

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

const EMPTY_RESULT: PaginatedResult<AccommodationSummary> = {
  items: [],
  page: 1,
  pageSize: 12,
  total: 0,
  totalPages: 1,
};

export default async function AlojamientosPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const result = await searchAccommodations({
    destinationSlug: params.destinationSlug,
    checkIn: params.checkIn,
    checkOut: params.checkOut,
    passengers: params.passengers ? Number(params.passengers) : undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    sort: (params.sort as never) ?? "relevance",
    page: params.page ? Number(params.page) : 1,
  }).catch(() => EMPTY_RESULT);

  function buildHref(page: number) {
    const next = new URLSearchParams(params as Record<string, string>);
    next.set("page", String(page));
    return `/alojamientos?${next.toString()}`;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold">Alojamientos</h1>
      <p className="mt-1 text-sm text-muted-foreground">{result.total} resultados</p>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <FiltersPanel />

        <div>
          {result.items.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((accommodation) => (
                <AccommodationCard key={accommodation.id} accommodation={accommodation} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No encontramos resultados con estos filtros. Probá ajustar las fechas o el precio.
            </p>
          )}

          <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
        </div>
      </div>
    </div>
  );
}
