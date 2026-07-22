import { AccommodationCard } from "@/components/product/AccommodationCard";
import { ExcursionCard } from "@/components/product/ExcursionCard";
import { GroupTripCard } from "@/components/product/GroupTripCard";
import { PackageCard } from "@/components/product/PackageCard";
import { HeroSearch } from "@/components/home/HeroSearch";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { FlightPath } from "@/components/home/FlightPath";
import { PromotionsCarousel } from "@/components/home/PromotionsCarousel";
import { getFeaturedAccommodations } from "@/lib/api/accommodations";
import { getDestinations } from "@/lib/api/destinations";
import { getFeaturedExcursions } from "@/lib/api/excursions";
import { getFeaturedGroupTrips } from "@/lib/api/group-trips";
import { getFeaturedPackages } from "@/lib/api/packages";
import { getActivePromotions } from "@/lib/api/promotions";
import type {
  AccommodationSummary,
  Destination,
  ExcursionSummary,
  GroupTripSummary,
  PackageSummary,
  Promotion,
} from "@/types/catalog";

export const revalidate = 300;

async function safe<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await promise;
  } catch {
    return fallback;
  }
}

export default async function Home() {
  const [
    destinations,
    featuredDestinations,
    featuredAccommodations,
    featuredExcursions,
    featuredGroupTrips,
    featuredPackages,
    activePromotions,
  ] = await Promise.all([
    safe<Destination[]>(getDestinations(false), []),
    safe<Destination[]>(getDestinations(true), []),
    safe<AccommodationSummary[]>(getFeaturedAccommodations(6), []),
    safe<ExcursionSummary[]>(getFeaturedExcursions(6), []),
    safe<GroupTripSummary[]>(getFeaturedGroupTrips(6), []),
    safe<PackageSummary[]>(getFeaturedPackages(6), []),
    safe<Promotion[]>(getActivePromotions(), []),
  ]);

  const nationalPackages = featuredPackages.filter((pkg) => !pkg.isInternational);
  const internationalPackages = featuredPackages.filter((pkg) => pkg.isInternational);

  return (
    <div className="flex flex-col gap-16 pb-20">
      <section className="relative overflow-hidden bg-gradient-to-b from-[var(--brand-sky)] to-transparent px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <FlightPath className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 sm:block" />
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--brand-ink)] sm:text-6xl">
            Descubrí tu próximo destino
          </h1>
          <p className="mt-3 text-muted-foreground sm:text-lg">
            Alojamientos, excursiones, viajes grupales y paquetes turísticos en un solo lugar.
          </p>
        </div>
        <div className="relative mx-auto mt-8 max-w-5xl">
          <HeroSearch destinations={destinations} />
        </div>
      </section>

      {featuredDestinations.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[var(--brand-ink)]">Destinos destacados</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {featuredDestinations.map((destination) => (
              <a
                key={destination.id}
                href={`/buscar?destinationSlug=${destination.slug}`}
                className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
              >
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-3">
                  <span className="text-sm font-medium text-white">{destination.name}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <FeaturedSection
        title="Alojamientos destacados"
        href="/alojamientos"
        isEmpty={featuredAccommodations.length === 0}
        emptyLabel="Todavía no hay alojamientos destacados publicados."
      >
        {featuredAccommodations.map((accommodation) => (
          <AccommodationCard key={accommodation.id} accommodation={accommodation} />
        ))}
      </FeaturedSection>

      <FeaturedSection
        title="Excursiones"
        href="/excursiones"
        isEmpty={featuredExcursions.length === 0}
        emptyLabel="Todavía no hay excursiones destacadas publicadas."
      >
        {featuredExcursions.map((excursion) => (
          <ExcursionCard key={excursion.id} excursion={excursion} />
        ))}
      </FeaturedSection>

      <FeaturedSection
        title="Viajes grupales"
        href="/viajes-grupales"
        isEmpty={featuredGroupTrips.length === 0}
        emptyLabel="Todavía no hay viajes grupales destacados publicados."
      >
        {featuredGroupTrips.map((groupTrip) => (
          <GroupTripCard key={groupTrip.id} groupTrip={groupTrip} />
        ))}
      </FeaturedSection>

      <FeaturedSection
        title="Paquetes internacionales"
        href="/paquetes?isInternational=true"
        isEmpty={internationalPackages.length === 0}
        emptyLabel="Todavía no hay paquetes internacionales destacados publicados."
      >
        {internationalPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </FeaturedSection>

      <FeaturedSection
        title="Paquetes nacionales"
        href="/paquetes?isInternational=false"
        isEmpty={nationalPackages.length === 0}
        emptyLabel="Todavía no hay paquetes nacionales destacados publicados."
      >
        {nationalPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </FeaturedSection>

      {activePromotions.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[var(--brand-ink)]">Promociones</h2>
          <div className="mt-6">
            <PromotionsCarousel promotions={activePromotions} />
          </div>
        </section>
      )}

      <section id="faq" className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[var(--brand-ink)]">Preguntas frecuentes</h2>
        <div className="mt-6">
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}

function FeaturedSection({
  title,
  href,
  isEmpty,
  emptyLabel,
  children,
}: {
  title: string;
  href: string;
  isEmpty: boolean;
  emptyLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-[var(--brand-ink)]">{title}</h2>
        <a href={href} className="text-sm font-medium text-primary hover:underline">
          Ver todos
        </a>
      </div>

      {isEmpty ? (
        <p className="mt-6 text-sm text-muted-foreground">{emptyLabel}</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
      )}
    </section>
  );
}
