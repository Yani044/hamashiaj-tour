import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { FeaturedRibbon } from "@/components/product/FeaturedRibbon";
import { formatPrice } from "@/lib/format";
import type { AccommodationSummary } from "@/types/catalog";

export function AccommodationCard({ accommodation }: { accommodation: AccommodationSummary }) {
  const mainImage = accommodation.images.find((img) => img.isMain) ?? accommodation.images[0];

  return (
    <Link
      href={`/alojamientos/${accommodation.slug}`}
      className="group block overflow-hidden rounded-xl border transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {accommodation.featured && <FeaturedRibbon />}
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={accommodation.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Sin imagen</div>
        )}
        <FavoriteButton
          className="absolute right-3 top-3"
          entry={{
            productType: "ACCOMMODATION",
            productId: accommodation.id,
            slug: accommodation.slug,
            name: accommodation.name,
            imageUrl: mainImage?.url,
          }}
        />
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground">
          {accommodation.destination.city ?? accommodation.destination.name}, {accommodation.destination.country}
        </p>
        <p className="mt-1 font-medium">{accommodation.name}</p>
        <p className="mt-2 text-sm">
          Desde <span className="font-semibold">{formatPrice(accommodation.basePrice)}</span> / noche
        </p>
      </div>
    </Link>
  );
}
