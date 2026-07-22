import { z } from "zod";
import { CategoryAppliesTo } from "../enums";

export const upsertCategorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  appliesTo: z.nativeEnum(CategoryAppliesTo),
});

export type UpsertCategoryInput = z.infer<typeof upsertCategorySchema>;

export const upsertServiceSchema = z.object({
  name: z.string().trim().min(2).max(80),
  icon: z.string().trim().max(60).optional(),
});

export type UpsertServiceInput = z.infer<typeof upsertServiceSchema>;
