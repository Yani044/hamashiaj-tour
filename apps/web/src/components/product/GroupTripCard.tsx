import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { FeaturedRibbon } from "@/components/product/FeaturedRibbon";
import { formatDate } from "@/lib/format";
import { formatPrice } from "@/lib/format";
import type { GroupTripSummary } from "@/types/catalog";

export function GroupTripCard({ groupTrip }: { groupTrip: GroupTripSummary }) {
  const mainImage = groupTrip.images.find((img) => img.isMain) ?? groupTrip.images[0];

  return (
    <Link
      href={`/viajes-grupales/${groupTrip.slug}`}
      className="group block overflow-hidden rounded-xl border transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {groupTrip.featured && <FeaturedRibbon />}
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={groupTrip.name}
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
            productType: "GROUP_TRIP",
            productId: groupTrip.id,
            slug: groupTrip.slug,
            name: groupTrip.name,
            imageUrl: mainImage?.url,
          }}
        />
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground">
          {groupTrip.destination.city ?? groupTrip.destination.name}, {groupTrip.destination.country}
        </p>
        <p className="mt-1 font-medium">{groupTrip.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">Salida: {formatDate(groupTrip.departureDate.slice(0, 10))}</p>
        <p className="mt-2 text-sm">
          Desde <span className="font-semibold">{formatPrice(groupTrip.price)}</span> / persona
        </p>
      </div>
    </Link>
  );
}
