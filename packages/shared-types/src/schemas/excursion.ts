import { z } from "zod";
import { PublishStatus } from "../enums";

export const upsertExcursionSchema = z.object({
  name: z.string().trim().min(2).max(150),
  description: z.string().trim().max(4000).optional(),
  duration: z.string().trim().max(60).optional(),
  includes: z.array(z.string().trim().min(1)).default([]),
  excludes: z.array(z.string().trim().min(1)).default([]),
  departurePoint: z.string().trim().max(200).optional(),
  schedule: z.string().trim().max(100).optional(),
  price: z.coerce.number().min(0),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.DRAFT),
  featured: z.boolean().default(false),
  destinationId: z.string().cuid(),
});

export type UpsertExcursionInput = z.infer<typeof upsertExcursionSchema>;
