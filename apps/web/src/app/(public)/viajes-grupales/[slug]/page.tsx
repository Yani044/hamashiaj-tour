import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { Gallery } from "@/components/product/Gallery";
import { GroupTripBookingCard } from "@/components/product/GroupTripBookingCard";
import { ItineraryList } from "@/components/product/ItineraryList";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ApiClientError } from "@/lib/api-client";
import { getGroupTripBySlug } from "@/lib/api/group-trips";
import { getWhatsappPhone } from "@/lib/api/site-config";
import { formatDate } from "@/lib/format";
import { jsonLdScript } from "@/lib/json-ld";

export const revalidate = 120;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function loadGroupTrip(slug: string) {
  try {
    return await getGroupTripBySlug(slug);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) return null;
    throw error;
  }
}

function groupTripDescription(groupTrip: Awaited<ReturnType<typeof loadGroupTrip>>) {
  if (!groupTrip) return undefined;
  const dates = `${formatDate(groupTrip.departureDate.slice(0, 10))} al ${formatDate(groupTrip.returnDate.slice(0, 10))}`;
  return `Viaje grupal a ${groupTrip.destination.name} del ${dates}. Cupos limitados, salida coordinada.`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const groupTrip = await loadGroupTrip(slug);
  if (!groupTrip) return {};

  const description = groupTripDescription(groupTrip);

  return {
    title: `${groupTrip.name} | Hamashiaj Tour`,
    description,
    openGraph: {
      title: groupTrip.name,
      description,
      images: groupTrip.images[0] ? [groupTrip.images[0].url] : undefined,
    },
  };
}

export default async function GroupTripDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const groupTrip = await loadGroupTrip(slug);
  if (!groupTrip) notFound();

  const whatsappPhone = await getWhatsappPhone()
    .then((r) => r.whatsappPhone)
    .catch(() => "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: groupTrip.name,
    description: groupTripDescription(groupTrip),
    departureTime: groupTrip.departureDate,
    arrivalTime: groupTrip.returnDate,
    offers: { "@type": "Offer", price: groupTrip.price, priceCurrency: "ARS" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <Gallery images={groupTrip.images} alt={groupTrip.name} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  {groupTrip.destination.city ?? groupTrip.destination.name}, {groupTrip.destination.country}
                </p>
                <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{groupTrip.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDate(groupTrip.departureDate.slice(0, 10))} – {formatDate(groupTrip.returnDate.slice(0, 10))}
                </p>
              </div>
              <FavoriteButton
                entry={{
                  productType: "GROUP_TRIP",
                  productId: groupTrip.id,
                  slug: groupTrip.slug,
                  name: groupTrip.name,
                  imageUrl: groupTrip.images[0]?.url,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            {groupTrip.hotelInfo && (
              <div>
                <p className="text-muted-foreground">Hotel</p>
                <p className="font-medium">{groupTrip.hotelInfo}</p>
              </div>
            )}
            {groupTrip.transportInfo && (
              <div>
                <p className="text-muted-foreground">Transporte</p>
                <p className="font-medium">{groupTrip.transportInfo}</p>
              </div>
            )}
            {groupTrip.coordinatorName && (
              <div>
                <p className="text-muted-foreground">Coordinador/a</p>
                <p className="font-medium">{groupTrip.coordinatorName}</p>
              </div>
            )}
          </div>

          <ItineraryList days={groupTrip.itineraryDays} />

          <ReviewsSection productFk={{ groupTripId: groupTrip.id }} reviews={groupTrip.reviews} />
        </div>

        <div>
          <GroupTripBookingCard
            groupTripId={groupTrip.id}
            name={groupTrip.name}
            price={groupTrip.price}
            departureDate={groupTrip.departureDate}
            returnDate={groupTrip.returnDate}
            availableSlots={groupTrip.availableSlots}
            whatsappPhone={whatsappPhone}
          />
        </div>
      </div>
    </div>
  );
}
