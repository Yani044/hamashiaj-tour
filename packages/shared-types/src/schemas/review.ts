import { z } from "zod";

export const createReviewSchema = z.object({
  authorName: z.string().trim().min(2).max(120),
  authorEmail: z.string().trim().email().max(200),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(10).max(1000),
  accommodationId: z.string().cuid().optional(),
  excursionId: z.string().cuid().optional(),
  groupTripId: z.string().cuid().optional(),
  packageId: z.string().cuid().optional(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
