import { z } from "zod";
import { GroupTripStatus } from "../enums";

export const upsertGroupTripSchema = z.object({
  name: z.string().trim().min(2).max(150),
  minPax: z.coerce.number().int().min(1).optional(),
  maxPax: z.coerce.number().int().min(1).optional(),
  availableSlots: z.coerce.number().int().min(0).default(0),
  departureDate: z.string().date(),
  returnDate: z.string().date(),
  hotelInfo: z.string().trim().max(500).optional(),
  transportInfo: z.string().trim().max(500).optional(),
  coordinatorName: z.string().trim().max(120).optional(),
  price: z.coerce.number().min(0),
  status: z.nativeEnum(GroupTripStatus).default(GroupTripStatus.OPEN),
  featured: z.boolean().default(false),
  destinationId: z.string().cuid(),
});

export type UpsertGroupTripInput = z.infer<typeof upsertGroupTripSchema>;
