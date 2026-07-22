"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useFavoritesStore, type FavoriteEntry } from "@/store/favoritesStore";

export function FavoriteButton({ entry, className }: { entry: FavoriteEntry; className?: string }) {
  const [mounted, setMounted] = useState(false);
  const toggle = useFavoritesStore((state) => state.toggle);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(entry.productId));

  useEffect(() => setMounted(true), []);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
      aria-pressed={mounted && isFavorite}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(entry);
      }}
      className={cn("bg-background/80 backdrop-blur", className)}
    >
      <Heart className={cn("size-4", mounted && isFavorite && "fill-destructive text-destructive")} />
    </Button>
  );
}
