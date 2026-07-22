import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { dashboardController } from "./dashboard.controller";

export const dashboardRouter = Router();

dashboardRouter.get("/stats", requireAuth, requireRole("ADMIN"), asyncHandler(dashboardController.getStats));
