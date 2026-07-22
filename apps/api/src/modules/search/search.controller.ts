import type { Request, Response } from "express";
import { ok } from "../../shared/apiResponse";
import { searchService } from "./search.service";

export const searchController = {
  async search(req: Request, res: Response) {
    const result = await searchService.search(req.query as never);
    return ok(res, result);
  },
};
