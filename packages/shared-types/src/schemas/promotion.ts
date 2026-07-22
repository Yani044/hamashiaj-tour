import { z } from "zod";

export const upsertPromotionSchema = z.object({
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().max(1000).optional(),
  discountLabel: z.string().trim().max(60).optional(),
  imageUrl: z.string().url().optional(),
  startDate: z.string().date(),
  endDate: z.string().date(),
  active: z.boolean().default(true),
  accommodationId: z.string().cuid().optional(),
  excursionId: z.string().cuid().optional(),
  groupTripId: z.string().cuid().optional(),
  packageId: z.string().cuid().optional(),
});

export type UpsertPromotionInput = z.infer<typeof upsertPromotionSchema>;
