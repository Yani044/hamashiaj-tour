import { createInquirySchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { writeFormLimiter } from "../../config/rateLimit";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { inquiriesController } from "./inquiries.controller";
import { inquiriesListQuerySchema, updateInquiryStatusSchema } from "./inquiries.dto";

export const inquiriesRouter = Router();
const admin = [requireAuth, requireRole("ADMIN")] as const;

inquiriesRouter.post("/", writeFormLimiter, validate(createInquirySchema), asyncHandler(inquiriesController.create));
inquiriesRouter.get("/", ...admin, validate(inquiriesListQuerySchema, "query"), asyncHandler(inquiriesController.listAdmin));
inquiriesRouter.patch(
  "/:id/status",
  ...admin,
  validate(updateInquiryStatusSchema),
  asyncHandler(inquiriesController.updateStatus),
);
