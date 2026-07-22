import { adminListQuerySchema, upsertItineraryDaySchema, upsertPackageSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { packagesController } from "./packages.controller";
import { setFeaturedSchema, setStatusSchema } from "./packages.dto";

export const packagesRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

packagesRouter.get("/admin", ...admin, validate(adminListQuerySchema, "query"), asyncHandler(packagesController.listAdmin));
packagesRouter.get("/admin/:id", ...admin, asyncHandler(packagesController.getById));
packagesRouter.get("/", asyncHandler(packagesController.listFeaturedPublic));
packagesRouter.get("/:slug", asyncHandler(packagesController.getBySlug));

packagesRouter.post("/", ...admin, validate(upsertPackageSchema), asyncHandler(packagesController.create));
packagesRouter.put("/:id", ...admin, validate(upsertPackageSchema), asyncHandler(packagesController.update));
packagesRouter.delete("/:id", ...admin, asyncHandler(packagesController.remove));
packagesRouter.post("/:id/duplicate", ...admin, asyncHandler(packagesController.duplicate));
packagesRouter.patch("/:id/status", ...admin, validate(setStatusSchema), asyncHandler(packagesController.setStatus));
packagesRouter.patch(
  "/:id/featured",
  ...admin,
  validate(setFeaturedSchema),
  asyncHandler(packagesController.setFeatured),
);

packagesRouter.get("/:id/itinerary", asyncHandler(packagesController.listItinerary));
packagesRouter.post(
  "/:id/itinerary",
  ...admin,
  validate(upsertItineraryDaySchema),
  asyncHandler(packagesController.addItineraryDay),
);
packagesRouter.put(
  "/:id/itinerary/:dayId",
  ...admin,
  validate(upsertItineraryDaySchema),
  asyncHandler(packagesController.updateItineraryDay),
);
packagesRouter.delete("/:id/itinerary/:dayId", ...admin, asyncHandler(packagesController.removeItineraryDay));
