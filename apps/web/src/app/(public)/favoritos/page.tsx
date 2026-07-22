"use client";

import Image from "next/image";
import Link from "next/link";
import { useFavoritesStore } from "@/store/favoritesStore";

export default function FavoritosPage() {
  const items = useFavoritesStore((state) => state.items);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold">Tus favoritos</h1>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Todavía no guardaste ningún alojamiento, excursión, viaje o paquete. Tocá el corazón en
          cualquier publicación para guardarla acá.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.productId}
              href={`/alojamientos/${item.slug}`}
              className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/50"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
                {item.imageUrl && <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />}
              </div>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
