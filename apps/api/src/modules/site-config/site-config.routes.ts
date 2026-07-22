import { Router } from "express";
import { z } from "zod";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { siteConfigController } from "./site-config.controller";

export const siteConfigRouter = Router();

const setValueSchema = z.object({ value: z.string().trim().min(1).max(40) });

siteConfigRouter.get("/whatsapp-phone", asyncHandler(siteConfigController.getWhatsappPhone));
siteConfigRouter.put(
  "/whatsapp-phone",
  requireAuth,
  requireRole("ADMIN"),
  validate(setValueSchema),
  asyncHandler(siteConfigController.setWhatsappPhone),
);
