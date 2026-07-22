import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { inquiriesService } from "./inquiries.service";

export const inquiriesController = {
  async create(req: Request, res: Response) {
    const inquiry = await inquiriesService.create(req.body);
    return created(res, inquiry);
  },

  async listAdmin(req: Request, res: Response) {
    const result = await inquiriesService.listAdmin(req.query as never);
    return ok(res, result);
  },

  async updateStatus(req: Request, res: Response) {
    const inquiry = await inquiriesService.updateStatus(req.params.id as string, req.body.status);
    return ok(res, inquiry);
  },
};
