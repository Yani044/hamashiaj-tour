import { z } from "zod";

const productFkShape = {
  accommodationId: z.string().cuid().optional(),
  excursionId: z.string().cuid().optional(),
  groupTripId: z.string().cuid().optional(),
  packageId: z.string().cuid().optional(),
};

export const signUploadSchema = z.object({
  folder: z.string().trim().min(1).max(60).default("hamashiaj-tour"),
});

export const attachImageSchema = z.object({
  ...productFkShape,
  url: z.string().url(),
  publicId: z.string().trim().min(1),
  isMain: z.boolean().default(false),
});

export const reorderImagesSchema = z.object({
  imageIds: z.array(z.string().cuid()).min(1),
});
