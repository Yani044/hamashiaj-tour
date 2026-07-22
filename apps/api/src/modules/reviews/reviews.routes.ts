import { createReviewSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { writeFormLimiter } from "../../config/rateLimit";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { approveReviewSchema, reviewsListQuerySchema } from "./reviews.dto";
import { reviewsController } from "./reviews.controller";

export const reviewsRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

reviewsRouter.post("/", writeFormLimiter, validate(createReviewSchema), asyncHandler(reviewsController.create));
reviewsRouter.get("/", ...admin, validate(reviewsListQuerySchema, "query"), asyncHandler(reviewsController.listAdmin));
reviewsRouter.patch(
  "/:id/approve",
  ...admin,
  validate(approveReviewSchema),
  asyncHandler(reviewsController.approve),
);
reviewsRouter.delete("/:id", ...admin, asyncHandler(reviewsController.remove));
