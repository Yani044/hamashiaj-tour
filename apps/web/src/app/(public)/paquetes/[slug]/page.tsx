import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { Gallery } from "@/components/product/Gallery";
import { ItineraryList } from "@/components/product/ItineraryList";
import { PackageBookingCard } from "@/components/product/PackageBookingCard";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ApiClientError } from "@/lib/api-client";
import { getPackageBySlug } from "@/lib/api/packages";
import { getWhatsappPhone } from "@/lib/api/site-config";
import { jsonLdScript } from "@/lib/json-ld";

export const revalidate = 120;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function loadPackage(slug: string) {
  try {
    return await getPackageBySlug(slug);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) return null;
    throw error;
  }
}

function packageDescription(pkg: Awaited<ReturnType<typeof loadPackage>>) {
  if (!pkg) return undefined;
  const scope = pkg.isInternational ? "internacional" : "nacional";
  const duration = pkg.duration ? ` de ${pkg.duration}` : "";
  return `Paquete turístico ${scope} a ${pkg.destination.name}${duration}. Consultá disponibilidad y precio.`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await loadPackage(slug);
  if (!pkg) return {};

  const description = packageDescription(pkg);

  return {
    title: `${pkg.name} | Hamashiaj Tour`,
    description,
    openGraph: {
      title: pkg.name,
      description,
      images: pkg.images[0] ? [pkg.images[0].url] : undefined,
    },
  };
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pkg = await loadPackage(slug);
  if (!pkg) notFound();

  const whatsappPhone = await getWhatsappPhone()
    .then((r) => r.whatsappPhone)
    .catch(() => "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.name,
    description: packageDescription(pkg),
    offers: { "@type": "Offer", price: pkg.price, priceCurrency: "ARS" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <Gallery images={pkg.images} alt={pkg.name} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{pkg.isInternational ? "Internacional" : "Nacional"}</Badge>
                  {pkg.duration && <span className="text-sm text-muted-foreground">{pkg.duration}</span>}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {pkg.destination.city ?? pkg.destination.name}, {pkg.destination.country}
                </p>
                <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{pkg.name}</h1>
              </div>
              <FavoriteButton
                entry={{
                  productType: "PACKAGE",
                  productId: pkg.id,
                  slug: pkg.slug,
                  name: pkg.name,
                  imageUrl: pkg.images[0]?.url,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            {pkg.hotelInfo && (
              <div>
                <p className="text-muted-foreground">Hotel</p>
                <p className="font-medium">{pkg.hotelInfo}</p>
              </div>
            )}
            {pkg.transportInfo && (
              <div>
                <p className="text-muted-foreground">Transporte</p>
                <p className="font-medium">{pkg.transportInfo}</p>
              </div>
            )}
          </div>

          {pkg.servicesIncluded.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">Servicios incluidos</h2>
              <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {pkg.servicesIncluded.map((service) => (
                  <li key={service} className="rounded-md border px-3 py-2 text-sm">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {pkg.includedExcursions.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">Excursiones incluidas</h2>
              <ul className="mt-2 space-y-1">
                {pkg.includedExcursions.map((excursion) => (
                  <li key={excursion.id}>
                    <Link href={`/excursiones/${excursion.slug}`} className="text-sm text-primary hover:underline">
                      {excursion.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ItineraryList days={pkg.itineraryDays} />

          {pkg.requiredDocs && (
            <div>
              <h2 className="text-lg font-semibold">Documentación requerida</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{pkg.requiredDocs}</p>
            </div>
          )}

          <ReviewsSection productFk={{ packageId: pkg.id }} reviews={pkg.reviews} />
        </div>

        <div>
          <PackageBookingCard packageId={pkg.id} name={pkg.name} price={pkg.price} whatsappPhone={whatsappPhone} />
        </div>
      </div>
    </div>
  );
}
