import { adminListQuerySchema, upsertCalendarDaySchema, upsertExcursionSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { excursionsController } from "./excursions.controller";
import { setFeaturedSchema, setStatusSchema } from "./excursions.dto";

export const excursionsRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

excursionsRouter.get("/admin", ...admin, validate(adminListQuerySchema, "query"), asyncHandler(excursionsController.listAdmin));
excursionsRouter.get("/admin/:id", ...admin, asyncHandler(excursionsController.getById));
excursionsRouter.get("/", asyncHandler(excursionsController.listFeaturedPublic));
excursionsRouter.get("/:slug", asyncHandler(excursionsController.getBySlug));

excursionsRouter.post("/", ...admin, validate(upsertExcursionSchema), asyncHandler(excursionsController.create));
excursionsRouter.put("/:id", ...admin, validate(upsertExcursionSchema), asyncHandler(excursionsController.update));
excursionsRouter.delete("/:id", ...admin, asyncHandler(excursionsController.remove));
excursionsRouter.post("/:id/duplicate", ...admin, asyncHandler(excursionsController.duplicate));
excursionsRouter.patch("/:id/status", ...admin, validate(setStatusSchema), asyncHandler(excursionsController.setStatus));
excursionsRouter.patch(
  "/:id/featured",
  ...admin,
  validate(setFeaturedSchema),
  asyncHandler(excursionsController.setFeatured),
);

excursionsRouter.get("/:id/calendar", asyncHandler(excursionsController.listCalendarDays));
excursionsRouter.put(
  "/:id/calendar",
  ...admin,
  validate(upsertCalendarDaySchema),
  asyncHandler(excursionsController.upsertCalendarDay),
);
excursionsRouter.delete("/:id/calendar/:dayId", ...admin, asyncHandler(excursionsController.removeCalendarDay));
