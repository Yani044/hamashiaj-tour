import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { FeaturedRibbon } from "@/components/product/FeaturedRibbon";
import { formatPrice } from "@/lib/format";
import type { PackageSummary } from "@/types/catalog";

export function PackageCard({ pkg }: { pkg: PackageSummary }) {
  const mainImage = pkg.images.find((img) => img.isMain) ?? pkg.images[0];

  return (
    <Link
      href={`/paquetes/${pkg.slug}`}
      className="group block overflow-hidden rounded-xl border transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {pkg.featured && <FeaturedRibbon />}
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={pkg.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Sin imagen</div>
        )}
        <Badge className="absolute bottom-3 left-3" variant="secondary">
          {pkg.isInternational ? "Internacional" : "Nacional"}
        </Badge>
        <FavoriteButton
          className="absolute right-3 top-3"
          entry={{ productType: "PACKAGE", productId: pkg.id, slug: pkg.slug, name: pkg.name, imageUrl: mainImage?.url }}
        />
      </div>

      <div className="p-4">
        <p className="text-sm text-muted-foreground">
          {pkg.destination.city ?? pkg.destination.name}, {pkg.destination.country}
        </p>
        <p className="mt-1 font-medium">{pkg.name}</p>
        <p className="mt-2 text-sm">
          Desde <span className="font-semibold">{formatPrice(pkg.price)}</span>
        </p>
      </div>
    </Link>
  );
}
