import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import type { Promotion } from "@/types/catalog";

function promotionHref(promotion: Promotion): string | null {
  if (promotion.accommodation) return `/alojamientos/${promotion.accommodation.slug}`;
  if (promotion.excursion) return `/excursiones/${promotion.excursion.slug}`;
  if (promotion.groupTrip) return `/viajes-grupales/${promotion.groupTrip.slug}`;
  if (promotion.package) return `/paquetes/${promotion.package.slug}`;
  return null;
}

export function PromotionsCarousel({ promotions }: { promotions: Promotion[] }) {
  if (promotions.length === 0) return null;

  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
      {promotions.map((promotion) => {
        const href = promotionHref(promotion);
        const card = (
          <div className="flex h-full flex-col justify-between rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{promotion.title}</p>
                {promotion.discountLabel && <Badge>{promotion.discountLabel}</Badge>}
              </div>
              {promotion.description && (
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{promotion.description}</p>
              )}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Válido hasta {formatDate(promotion.endDate.slice(0, 10))}
            </p>
          </div>
        );

        return (
          <div key={promotion.id} className="w-72 shrink-0 snap-start">
            {href ? (
              <Link href={href} className="block h-full">
                {card}
              </Link>
            ) : (
              card
            )}
          </div>
        );
      })}
    </div>
  );
}
