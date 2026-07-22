import { upsertCategorySchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { categoriesController } from "./categories.controller";

export const categoriesRouter = Router();

categoriesRouter.get("/", asyncHandler(categoriesController.list));
categoriesRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertCategorySchema),
  asyncHandler(categoriesController.create),
);
categoriesRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  validate(upsertCategorySchema),
  asyncHandler(categoriesController.update),
);
categoriesRouter.delete("/:id", requireAuth, requireRole("ADMIN"), asyncHandler(categoriesController.remove));
