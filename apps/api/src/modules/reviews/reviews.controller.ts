import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { reviewsService } from "./reviews.service";

export const reviewsController = {
  async create(req: Request, res: Response) {
    const review = await reviewsService.create(req.body);
    return created(res, review);
  },

  async listAdmin(req: Request, res: Response) {
    const { page, pageSize, approved } = req.query as unknown as { page: number; pageSize: number; approved?: boolean };
    const result = await reviewsService.listAdmin(page, pageSize, approved);
    return ok(res, result);
  },

  async approve(req: Request, res: Response) {
    const review = await reviewsService.approve(req.params.id as string, req.body.approved);
    return ok(res, review);
  },

  async remove(req: Request, res: Response) {
    await reviewsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },
};
