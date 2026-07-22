import { z } from "zod";

export const setStatusSchema = z.object({
  status: z.enum(["OPEN", "FULL", "CLOSED"]),
});

export const setFeaturedSchema = z.object({
  featured: z.boolean(),
});
