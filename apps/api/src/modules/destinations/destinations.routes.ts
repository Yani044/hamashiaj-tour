import { upsertDestinationSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { destinationsController } from "./destinations.controller";

export const destinationsRouter = Router();

destinationsRouter.get("/", asyncHandler(destinationsController.list));
destinationsRouter.get("/:slug", asyncHandler(destinationsController.getBySlug));

destinationsRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertDestinationSchema),
  asyncHandler(destinationsController.create),
);
destinationsRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertDestinationSchema),
  asyncHandler(destinationsController.update),
);
destinationsRouter.delete("/:id", requireAuth, requireRole("ADMIN"), asyncHandler(destinationsController.remove));
