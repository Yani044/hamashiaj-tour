import { z } from "zod";
import { ProductType } from "../enums";

export const createInquirySchema = z.object({
  productType: z.nativeEnum(ProductType),
  accommodationId: z.string().cuid().optional(),
  excursionId: z.string().cuid().optional(),
  groupTripId: z.string().cuid().optional(),
  packageId: z.string().cuid().optional(),
  productLabel: z.string().trim().min(1).max(200),
  checkIn: z.string().date().optional(),
  checkOut: z.string().date().optional(),
  passengers: z.coerce.number().int().min(1).max(50).optional(),
  customerName: z.string().trim().max(120).optional(),
  customerPhone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(1).max(2000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
