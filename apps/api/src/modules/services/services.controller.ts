import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { servicesService } from "./services.service";

export const servicesController = {
  async list(_req: Request, res: Response) {
    const services = await servicesService.list();
    return ok(res, services);
  },

  async create(req: Request, res: Response) {
    const service = await servicesService.create(req.body);
    return created(res, service);
  },

  async update(req: Request, res: Response) {
    const service = await servicesService.update(req.params.id as string, req.body);
    return ok(res, service);
  },

  async remove(req: Request, res: Response) {
    await servicesService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },
};
