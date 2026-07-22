import { z } from "zod";

export const setStatusSchema = z.object({
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN"]),
});

export const setFeaturedSchema = z.object({
  featured: z.boolean(),
});
