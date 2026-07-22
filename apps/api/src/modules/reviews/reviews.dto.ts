import { z } from "zod";

export const reviewsListQuerySchema = z.object({
  approved: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => (v === undefined ? undefined : v === "true")),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const approveReviewSchema = z.object({
  approved: z.boolean(),
});
