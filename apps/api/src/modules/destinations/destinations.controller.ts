import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { destinationsService } from "./destinations.service";

export const destinationsController = {
  async list(req: Request, res: Response) {
    const featuredOnly = req.query.featured === "true";
    const destinations = await destinationsService.list(featuredOnly);
    return ok(res, destinations);
  },

  async getBySlug(req: Request, res: Response) {
    const destination = await destinationsService.getBySlug(req.params.slug as string);
    return ok(res, destination);
  },

  async create(req: Request, res: Response) {
    const destination = await destinationsService.create(req.body);
    return created(res, destination);
  },

  async update(req: Request, res: Response) {
    const destination = await destinationsService.update(req.params.id as string, req.body);
    return ok(res, destination);
  },

  async remove(req: Request, res: Response) {
    await destinationsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },
};
