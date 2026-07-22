import { z } from "zod";

export const upsertDestinationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  country: z.string().trim().min(2).max(80),
  province: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  description: z.string().trim().max(2000).optional(),
  imageUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
  order: z.coerce.number().int().default(0),
});

export type UpsertDestinationInput = z.infer<typeof upsertDestinationSchema>;
