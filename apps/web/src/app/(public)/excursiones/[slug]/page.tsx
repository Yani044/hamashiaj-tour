import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvailabilityCalendar } from "@/components/product/AvailabilityCalendar";
import { ExcursionBookingCard } from "@/components/product/ExcursionBookingCard";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { Gallery } from "@/components/product/Gallery";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ApiClientError } from "@/lib/api-client";
import { getExcursionBySlug } from "@/lib/api/excursions";
import { getWhatsappPhone } from "@/lib/api/site-config";
import { jsonLdScript } from "@/lib/json-ld";

export const revalidate = 120;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function loadExcursion(slug: string) {
  try {
    return await getExcursionBySlug(slug);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const excursion = await loadExcursion(slug);
  if (!excursion) return {};

  return {
    title: `${excursion.name} | Hamashiaj Tour`,
    description: excursion.description?.slice(0, 160),
    openGraph: {
      title: excursion.name,
      description: excursion.description ?? undefined,
      images: excursion.images[0] ? [excursion.images[0].url] : undefined,
    },
  };
}

export default async function ExcursionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const excursion = await loadExcursion(slug);
  if (!excursion) notFound();

  const whatsappPhone = await getWhatsappPhone()
    .then((r) => r.whatsappPhone)
    .catch(() => "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: excursion.name,
    description: excursion.description ?? undefined,
    offers: { "@type": "Offer", price: excursion.price, priceCurrency: "ARS" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <Gallery images={excursion.images} alt={excursion.name} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  {excursion.destination.city ?? excursion.destination.name}, {excursion.destination.country}
                </p>
                <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{excursion.name}</h1>
              </div>
              <FavoriteButton
                entry={{
                  productType: "EXCURSION",
                  productId: excursion.id,
                  slug: excursion.slug,
                  name: excursion.name,
                  imageUrl: excursion.images[0]?.url,
                }}
              />
            </div>
            {excursion.description && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {excursion.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {excursion.duration && (
              <div>
                <p className="text-muted-foreground">Duración</p>
                <p className="font-medium">{excursion.duration}</p>
              </div>
            )}
            {excursion.schedule && (
              <div>
                <p className="text-muted-foreground">Horario</p>
                <p className="font-medium">{excursion.schedule}</p>
              </div>
            )}
            {excursion.departurePoint && (
              <div className="col-span-2">
                <p className="text-muted-foreground">Punto de salida</p>
                <p className="font-medium">{excursion.departurePoint}</p>
              </div>
            )}
          </div>

          {(excursion.includes.length > 0 || excursion.excludes.length > 0) && (
            <div className="grid gap-6 sm:grid-cols-2">
              {excursion.includes.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold">Incluye</h2>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {excursion.includes.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {excursion.excludes.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold">No incluye</h2>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {excursion.excludes.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div>
            <h2 className="text-xl font-semibold">Disponibilidad</h2>
            <p className="mt-1 text-sm text-muted-foreground">Próximos 30 días. Consultá fechas específicas por WhatsApp.</p>
            <div className="mt-3">
              <AvailabilityCalendar calendarDays={excursion.calendarDays} />
            </div>
          </div>

          <ReviewsSection productFk={{ excursionId: excursion.id }} reviews={excursion.reviews} />
        </div>

        <div>
          <ExcursionBookingCard
            excursionId={excursion.id}
            name={excursion.name}
            price={excursion.price}
            whatsappPhone={whatsappPhone}
          />
        </div>
      </div>
    </div>
  );
}
