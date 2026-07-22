import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AvailabilityCalendar } from "@/components/product/AvailabilityCalendar";
import { BookingCard } from "@/components/product/BookingCard";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { Gallery } from "@/components/product/Gallery";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ApiClientError } from "@/lib/api-client";
import { getAccommodationBySlug } from "@/lib/api/accommodations";
import { getWhatsappPhone } from "@/lib/api/site-config";
import { formatPrice } from "@/lib/format";
import { jsonLdScript } from "@/lib/json-ld";

export const revalidate = 120;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function loadAccommodation(slug: string) {
  try {
    return await getAccommodationBySlug(slug);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const accommodation = await loadAccommodation(slug);
  if (!accommodation) return {};

  return {
    title: `${accommodation.name} | Hamashiaj Tour`,
    description: accommodation.description?.slice(0, 160),
    openGraph: {
      title: accommodation.name,
      description: accommodation.description ?? undefined,
      images: accommodation.images[0] ? [accommodation.images[0].url] : undefined,
    },
  };
}

export default async function AccommodationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const accommodation = await loadAccommodation(slug);
  if (!accommodation) notFound();

  const whatsappPhone = await getWhatsappPhone()
    .then((r) => r.whatsappPhone)
    .catch(() => "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: accommodation.name,
    description: accommodation.description ?? undefined,
    address: accommodation.address ?? undefined,
    priceRange: formatPrice(accommodation.basePrice),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <Gallery images={accommodation.images} alt={accommodation.name} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  {accommodation.destination.city ?? accommodation.destination.name}, {accommodation.destination.country}
                </p>
                <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{accommodation.name}</h1>
              </div>
              <FavoriteButton
                entry={{
                  productType: "ACCOMMODATION",
                  productId: accommodation.id,
                  slug: accommodation.slug,
                  name: accommodation.name,
                  imageUrl: accommodation.images[0]?.url,
                }}
              />
            </div>
            {accommodation.description && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {accommodation.description}
              </p>
            )}
          </div>

          {accommodation.amenities.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold">Servicios</h2>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {accommodation.amenities.map((amenity) => (
                  <li key={amenity.id} className="rounded-md border px-3 py-2 text-sm">
                    {amenity.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {accommodation.address && (
            <div>
              <h2 className="text-xl font-semibold">Ubicación</h2>
              <p className="mt-2 text-sm text-muted-foreground">{accommodation.address}</p>
              <div className="mt-3 overflow-hidden rounded-xl border">
                <iframe
                  title="Mapa de ubicación"
                  className="h-72 w-full"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(accommodation.address)}&output=embed`}
                />
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-semibold">Disponibilidad</h2>
            <p className="mt-1 text-sm text-muted-foreground">Próximos 30 días. Consultá fechas específicas por WhatsApp.</p>
            <div className="mt-3">
              <AvailabilityCalendar calendarDays={accommodation.calendarDays} />
            </div>
          </div>

          {accommodation.policies && (
            <div>
              <h2 className="text-xl font-semibold">Políticas</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{accommodation.policies}</p>
            </div>
          )}

          <ReviewsSection productFk={{ accommodationId: accommodation.id }} reviews={accommodation.reviews} />
        </div>

        <div>
          <BookingCard
            accommodationId={accommodation.id}
            name={accommodation.name}
            basePrice={accommodation.basePrice}
            whatsappPhone={whatsappPhone}
          />
        </div>
      </div>
    </div>
  );
}
