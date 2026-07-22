import { z } from "zod";

export const adminListQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type AdminListQuery = z.infer<typeof adminListQuerySchema>;
