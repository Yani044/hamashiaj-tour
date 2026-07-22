import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { FeaturedRibbon } from "@/components/product/FeaturedRibbon";
import { formatPrice } from "@/lib/format";
import type { ExcursionSummary } from "@/types/catalog";

export function ExcursionCard({ excursion }: { excursion: ExcursionSummary }) {
  const mainImage = excursion.images.find((img) => img.isMain) ?? excursion.images[0];

  return (
    <Link
      href={`/excursiones/${excursion.slug}`}
      className="group block overflow-hidden rounded-xl border transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {excursion.featured && <FeaturedRibbon />}
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={excursion.name}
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
            productType: "EXCURSION",
            productId: excursion.id,
            slug: excursion.slug,
            name: excursion.name,
            imageUrl: mainImage?.url,
          }}
        />
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground">
          {excursion.destination.city ?? excursion.destination.name}, {excursion.destination.country}
        </p>
        <p className="mt-1 font-medium">{excursion.name}</p>
        <p className="mt-2 text-sm">
          Desde <span className="font-semibold">{formatPrice(excursion.price)}</span> / persona
        </p>
      </div>
    </Link>
  );
}
