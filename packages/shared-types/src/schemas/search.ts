import { z } from "zod";
import { ProductType } from "../enums";

export const searchQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  destinationSlug: z.string().trim().max(120).optional(),
  country: z.string().trim().max(80).optional(),
  province: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  type: z.nativeEnum(ProductType).optional(),
  checkIn: z.string().date().optional(),
  checkOut: z.string().date().optional(),
  passengers: z.coerce.number().int().min(1).max(50).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  serviceIds: z.array(z.string()).optional(),
  isInternational: z.coerce.boolean().optional(),
  sort: z.enum(["relevance", "price_asc", "price_desc", "newest"]).default("relevance"),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(12),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;
