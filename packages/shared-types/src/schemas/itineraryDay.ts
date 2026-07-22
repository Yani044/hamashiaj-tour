import { z } from "zod";

export const upsertItineraryDaySchema = z.object({
  dayNumber: z.coerce.number().int().min(1),
  title: z.string().trim().min(1).max(150),
  description: z.string().trim().max(2000).optional(),
});

export type UpsertItineraryDayInput = z.infer<typeof upsertItineraryDaySchema>;
