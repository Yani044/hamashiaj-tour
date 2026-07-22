import type { CategoryAppliesTo } from "@hamashiaj/shared-types";
import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { categoriesService } from "./categories.service";

export const categoriesController = {
  async list(req: Request, res: Response) {
    const appliesTo = req.query.appliesTo as CategoryAppliesTo | undefined;
    const categories = await categoriesService.list(appliesTo);
    return ok(res, categories);
  },

  async create(req: Request, res: Response) {
    const category = await categoriesService.create(req.body);
    return created(res, category);
  },

  async update(req: Request, res: Response) {
    const category = await categoriesService.update(req.params.id as string, req.body);
    return ok(res, category);
  },

  async remove(req: Request, res: Response) {
    await categoriesService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },
};
