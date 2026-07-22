import { z } from "zod";
import { PublishStatus } from "../enums";

export const upsertAccommodationSchema = z.object({
  name: z.string().trim().min(2).max(150),
  description: z.string().trim().max(4000).optional(),
  address: z.string().trim().max(200).optional(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  roomCount: z.coerce.number().int().min(0).optional(),
  maxCapacity: z.coerce.number().int().min(1).optional(),
  checkInTime: z.string().trim().max(10).optional(),
  checkOutTime: z.string().trim().max(10).optional(),
  policies: z.string().trim().max(2000).optional(),
  basePrice: z.coerce.number().min(0),
  status: z.nativeEnum(PublishStatus).default(PublishStatus.DRAFT),
  featured: z.boolean().default(false),
  destinationId: z.string().cuid(),
  categoryId: z.string().cuid().optional(),
  amenityIds: z.array(z.string().cuid()).default([]),
});

export type UpsertAccommodationInput = z.infer<typeof upsertAccommodationSchema>;

export const upsertSeasonSchema = z.object({
  name: z.string().trim().min(2).max(80),
  startDate: z.string().date(),
  endDate: z.string().date(),
  priceModifier: z.coerce.number(),
});

export type UpsertSeasonInput = z.infer<typeof upsertSeasonSchema>;

export const upsertCalendarDaySchema = z.object({
  date: z.string().date(),
  status: z.enum(["AVAILABLE", "BOOKED", "BLOCKED"]),
  priceOverride: z.coerce.number().min(0).optional(),
});

export type UpsertCalendarDayInput = z.infer<typeof upsertCalendarDaySchema>;
