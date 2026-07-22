import { adminListQuerySchema, upsertGroupTripSchema, upsertItineraryDaySchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { groupTripsController } from "./group-trips.controller";
import { setFeaturedSchema, setStatusSchema } from "./group-trips.dto";

export const groupTripsRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

groupTripsRouter.get("/admin", ...admin, validate(adminListQuerySchema, "query"), asyncHandler(groupTripsController.listAdmin));
groupTripsRouter.get("/admin/:id", ...admin, asyncHandler(groupTripsController.getById));
groupTripsRouter.get("/", asyncHandler(groupTripsController.listFeaturedPublic));
groupTripsRouter.get("/:slug", asyncHandler(groupTripsController.getBySlug));

groupTripsRouter.post("/", ...admin, validate(upsertGroupTripSchema), asyncHandler(groupTripsController.create));
groupTripsRouter.put("/:id", ...admin, validate(upsertGroupTripSchema), asyncHandler(groupTripsController.update));
groupTripsRouter.delete("/:id", ...admin, asyncHandler(groupTripsController.remove));
groupTripsRouter.post("/:id/duplicate", ...admin, asyncHandler(groupTripsController.duplicate));
groupTripsRouter.patch("/:id/status", ...admin, validate(setStatusSchema), asyncHandler(groupTripsController.setStatus));
groupTripsRouter.patch(
  "/:id/featured",
  ...admin,
  validate(setFeaturedSchema),
  asyncHandler(groupTripsController.setFeatured),
);

groupTripsRouter.get("/:id/itinerary", asyncHandler(groupTripsController.listItinerary));
groupTripsRouter.post(
  "/:id/itinerary",
  ...admin,
  validate(upsertItineraryDaySchema),
  asyncHandler(groupTripsController.addItineraryDay),
);
groupTripsRouter.put(
  "/:id/itinerary/:dayId",
  ...admin,
  validate(upsertItineraryDaySchema),
  asyncHandler(groupTripsController.updateItineraryDay),
);
groupTripsRouter.delete("/:id/itinerary/:dayId", ...admin, asyncHandler(groupTripsController.removeItineraryDay));
