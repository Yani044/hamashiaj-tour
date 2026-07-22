import type { PaginatedResult } from "@hamashiaj/shared-types";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PackageCard } from "@/components/product/PackageCard";
import { FiltersPanel } from "@/components/search/FiltersPanel";
import { Pagination } from "@/components/shared/Pagination";
import { cn } from "@/lib/utils";
import { searchPackages } from "@/lib/api/packages";
import type { PackageSummary } from "@/types/catalog";

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

const EMPTY_RESULT: PaginatedResult<PackageSummary> = { items: [], page: 1, pageSize: 12, total: 0, totalPages: 1 };

export default async function PaquetesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const isInternational = params.isInternational === "true" ? true : params.isInternational === "false" ? false : undefined;

  const result = await searchPackages({
    destinationSlug: params.destinationSlug,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    isInternational,
    sort: (params.sort as never) ?? "relevance",
    page: params.page ? Number(params.page) : 1,
  }).catch(() => EMPTY_RESULT);

  function buildHref(page: number) {
    const next = new URLSearchParams(params as Record<string, string>);
    next.set("page", String(page));
    return `/paquetes?${next.toString()}`;
  }

  function buildFilterHref(value: string | undefined) {
    const next = new URLSearchParams(params as Record<string, string>);
    if (value) next.set("isInternational", value);
    else next.delete("isInternational");
    next.set("page", "1");
    return `/paquetes?${next.toString()}`;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold">Paquetes turísticos</h1>
      <p className="mt-1 text-sm text-muted-foreground">{result.total} resultados</p>

      <div className="mt-4 flex gap-2">
        {[
          { label: "Todos", value: undefined },
          { label: "Nacionales", value: "false" },
          { label: "Internacionales", value: "true" },
        ].map((option) => (
          <Link key={option.label} href={buildFilterHref(option.value)}>
            <Badge variant={params.isInternational === option.value ? "default" : "outline"} className={cn("cursor-pointer")}>
              {option.label}
            </Badge>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <FiltersPanel />

        <div>
          {result.items.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No encontramos paquetes con estos filtros.</p>
          )}

          <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
        </div>
      </div>
    </div>
  );
}
