import { z } from "zod";
import { PublishStatus } from "../enums";

export const upsertPackageSchema = z.object({
  name: z.string().trim().min(2).max(150),
  isInternational: z.boolean().default(false),
  hotelInfo: z.string().trim().max(500).optional(),
  transportInfo: z.string().trim().max(500).optional(),
  duration: z.string().trim().max(60).optional(),
  servicesIncluded: z.array(z.string().trim().min(1)).default([]),
  requiredDocs: z.string().trim().max(1000).optional(),
  price: z.coerce.number().min(0),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.DRAFT),
  featured: z.boolean().default(false),
  destinationId: z.string().cuid(),
  includedExcursionIds: z.array(z.string().cuid()).default([]),
});

export type UpsertPackageInput = z.infer<typeof upsertPackageSchema>;
