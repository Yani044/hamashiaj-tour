import {
  adminListQuerySchema,
  upsertAccommodationSchema,
  upsertCalendarDaySchema,
  upsertSeasonSchema,
} from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { accommodationsController } from "./accommodations.controller";
import { setFeaturedSchema, setStatusSchema } from "./accommodations.dto";

export const accommodationsRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

accommodationsRouter.get("/admin", ...admin, validate(adminListQuerySchema, "query"), asyncHandler(accommodationsController.listAdmin));
accommodationsRouter.get("/admin/:id", ...admin, asyncHandler(accommodationsController.getById));
accommodationsRouter.get("/", asyncHandler(accommodationsController.listFeaturedPublic));
accommodationsRouter.get("/:slug", asyncHandler(accommodationsController.getBySlug));

accommodationsRouter.post("/", ...admin, validate(upsertAccommodationSchema), asyncHandler(accommodationsController.create));
accommodationsRouter.put("/:id", ...admin, validate(upsertAccommodationSchema), asyncHandler(accommodationsController.update));
accommodationsRouter.delete("/:id", ...admin, asyncHandler(accommodationsController.remove));
accommodationsRouter.post("/:id/duplicate", ...admin, asyncHandler(accommodationsController.duplicate));
accommodationsRouter.patch("/:id/status", ...admin, validate(setStatusSchema), asyncHandler(accommodationsController.setStatus));
accommodationsRouter.patch(
  "/:id/featured",
  ...admin,
  validate(setFeaturedSchema),
  asyncHandler(accommodationsController.setFeatured),
);

accommodationsRouter.get("/:id/seasons", ...admin, asyncHandler(accommodationsController.listSeasons));
accommodationsRouter.post(
  "/:id/seasons",
  ...admin,
  validate(upsertSeasonSchema),
  asyncHandler(accommodationsController.addSeason),
);
accommodationsRouter.put(
  "/:id/seasons/:seasonId",
  ...admin,
  validate(upsertSeasonSchema),
  asyncHandler(accommodationsController.updateSeason),
);
accommodationsRouter.delete("/:id/seasons/:seasonId", ...admin, asyncHandler(accommodationsController.removeSeason));

accommodationsRouter.get("/:id/calendar", asyncHandler(accommodationsController.listCalendarDays));
accommodationsRouter.put(
  "/:id/calendar",
  ...admin,
  validate(upsertCalendarDaySchema),
  asyncHandler(accommodationsController.upsertCalendarDay),
);
accommodationsRouter.delete("/:id/calendar/:dayId", ...admin, asyncHandler(accommodationsController.removeCalendarDay));
