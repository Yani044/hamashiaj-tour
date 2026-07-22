import { upsertPromotionSchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { promotionsController } from "./promotions.controller";

export const promotionsRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

promotionsRouter.get("/", asyncHandler(promotionsController.listActivePublic));
promotionsRouter.get("/admin", ...admin, asyncHandler(promotionsController.listAdmin));
promotionsRouter.post("/", ...admin, validate(upsertPromotionSchema), asyncHandler(promotionsController.create));
promotionsRouter.put("/:id", ...admin, validate(upsertPromotionSchema), asyncHandler(promotionsController.update));
promotionsRouter.delete("/:id", ...admin, asyncHandler(promotionsController.remove));
