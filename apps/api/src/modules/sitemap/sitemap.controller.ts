import type { Request, Response } from "express";
import { ok } from "../../shared/apiResponse";
import { sitemapService } from "./sitemap.service";

export const sitemapController = {
  async listPublicUrls(_req: Request, res: Response) {
    const urls = await sitemapService.listPublicUrls();
    return ok(res, urls);
  },
};
