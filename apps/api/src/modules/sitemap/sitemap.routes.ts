import { Router } from "express";
import { asyncHandler } from "../../shared/asyncHandler";
import { sitemapController } from "./sitemap.controller";

export const sitemapRouter = Router();

sitemapRouter.get("/urls", asyncHandler(sitemapController.listPublicUrls));
