import type { Request, Response } from "express";
import { ok } from "../../shared/apiResponse";
import { dashboardService } from "./dashboard.service";

export const dashboardController = {
  async getStats(_req: Request, res: Response) {
    const stats = await dashboardService.getStats();
    return ok(res, stats);
  },
};
