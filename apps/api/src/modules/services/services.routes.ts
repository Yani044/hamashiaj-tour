import { upsertServiceSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { servicesController } from "./services.controller";

export const servicesRouter = Router();

servicesRouter.get("/", asyncHandler(servicesController.list));
servicesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertServiceSchema),
  asyncHandler(servicesController.create),
);
servicesRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertServiceSchema),
  asyncHandler(servicesController.update),
);
servicesRouter.delete("/:id", requireAuth, requireRole("ADMIN"), asyncHandler(servicesController.remove));
