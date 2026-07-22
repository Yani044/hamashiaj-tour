import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { promotionsService } from "./promotions.service";

export const promotionsController = {
  async listActivePublic(_req: Request, res: Response) {
    const promotions = await promotionsService.listActivePublic();
    return ok(res, promotions);
  },

  async listAdmin(_req: Request, res: Response) {
    const promotions = await promotionsService.listAdmin();
    return ok(res, promotions);
  },

  async create(req: Request, res: Response) {
    const promotion = await promotionsService.create(req.body);
    return created(res, promotion);
  },

  async update(req: Request, res: Response) {
    const promotion = await promotionsService.update(req.params.id as string, req.body);
    return ok(res, promotion);
  },

  async remove(req: Request, res: Response) {
    await promotionsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },
};
