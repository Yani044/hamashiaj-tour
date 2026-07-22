import { searchQuerySchema } from "@hamashiaj/shared-types";
import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../shared/asyncHandler";
import { searchController } from "./search.controller";

export const searchRouter = Router();

searchRouter.get("/", validate(searchQuerySchema, "query"), asyncHandler(searchController.search));
