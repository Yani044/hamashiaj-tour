"use client";

import type { ProductType } from "@hamashiaj/shared-types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavoriteEntry {
  productType: ProductType;
  productId: string;
  slug: string;
  name: string;
  imageUrl?: string;
}

interface FavoritesState {
  items: FavoriteEntry[];
  toggle: (entry: FavoriteEntry) => void;
  isFavorite: (productId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (entry) => {
        const exists = get().items.some((item) => item.productId === entry.productId);
        set({
          items: exists
            ? get().items.filter((item) => item.productId !== entry.productId)
            : [...get().items, entry],
        });
      },
      isFavorite: (productId) => get().items.some((item) => item.productId === productId),
    }),
    { name: "hamashiaj-favorites" },
  ),
);
