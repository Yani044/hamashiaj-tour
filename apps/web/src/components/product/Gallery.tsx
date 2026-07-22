"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/types/catalog";

export function Gallery({ images, alt }: { images: ProductImage[]; alt: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sorted = [...images].sort((a, b) => a.order - b.order);

  if (sorted.length === 0) {
    return <div className="aspect-video w-full rounded-xl bg-muted" />;
  }

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl">
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          className="relative col-span-2 row-span-2 aspect-square sm:aspect-auto"
        >
          <Image src={sorted[0]!.url} alt={alt} fill sizes="50vw" className="object-cover" priority />
        </button>
        {sorted.slice(1, 5).map((image, i) => (
          <button key={image.id} type="button" onClick={() => setOpenIndex(i + 1)} className="relative aspect-square">
            <Image src={image.url} alt={alt} fill sizes="25vw" className="object-cover" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 text-white"
            onClick={() => setOpenIndex(null)}
            aria-label="Cerrar"
          >
            <X className="size-6" />
          </button>
          <div className="relative h-full max-h-[80vh] w-full max-w-4xl">
            <Image src={sorted[openIndex]!.url} alt={alt} fill sizes="90vw" className="object-contain" />
          </div>
        </div>
      )}
    </>
  );
}
