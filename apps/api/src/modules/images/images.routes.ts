import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { attachImageSchema, reorderImagesSchema, signUploadSchema } from "./images.dto";
import { imagesController } from "./images.controller";

export const imagesRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

imagesRouter.post("/sign", ...admin, validate(signUploadSchema), asyncHandler(imagesController.sign));
imagesRouter.post("/", ...admin, validate(attachImageSchema), asyncHandler(imagesController.attach));
imagesRouter.put(
  "/:field/:productId/reorder",
  ...admin,
  validate(reorderImagesSchema),
  asyncHandler(imagesController.reorder),
);
imagesRouter.patch("/:field/:productId/:imageId/main", ...admin, asyncHandler(imagesController.setMain));
imagesRouter.delete("/:imageId", ...admin, asyncHandler(imagesController.remove));
