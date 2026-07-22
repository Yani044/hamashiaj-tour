import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { excursionsCalendarService } from "./excursions.calendar.service";
import { excursionsService } from "./excursions.service";

export const excursionsController = {
  async listFeaturedPublic(req: Request, res: Response) {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const excursions = await excursionsService.listFeaturedPublic(limit);
    return ok(res, excursions);
  },

  async listAdmin(req: Request, res: Response) {
    const result = await excursionsService.listAdmin(req.query as never);
    return ok(res, result);
  },

  async getBySlug(req: Request, res: Response) {
    const excursion = await excursionsService.getBySlug(req.params.slug as string);
    return ok(res, excursion);
  },

  async getById(req: Request, res: Response) {
    const excursion = await excursionsService.getById(req.params.id as string);
    return ok(res, excursion);
  },

  async create(req: Request, res: Response) {
    const excursion = await excursionsService.create(req.body);
    return created(res, excursion);
  },

  async update(req: Request, res: Response) {
    const excursion = await excursionsService.update(req.params.id as string, req.body);
    return ok(res, excursion);
  },

  async remove(req: Request, res: Response) {
    await excursionsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },

  async duplicate(req: Request, res: Response) {
    const excursion = await excursionsService.duplicate(req.params.id as string);
    return created(res, excursion);
  },

  async setStatus(req: Request, res: Response) {
    const excursion = await excursionsService.setStatus(req.params.id as string, req.body.status);
    return ok(res, excursion);
  },

  async setFeatured(req: Request, res: Response) {
    const excursion = await excursionsService.setFeatured(req.params.id as string, req.body.featured);
    return ok(res, excursion);
  },

  async listCalendarDays(req: Request, res: Response) {
    const days = await excursionsCalendarService.listCalendarDays(
      req.params.id as string,
      req.query.from as string | undefined,
      req.query.to as string | undefined,
    );
    return ok(res, days);
  },

  async upsertCalendarDay(req: Request, res: Response) {
    const day = await excursionsCalendarService.upsertCalendarDay(req.params.id as string, req.body);
    return ok(res, day);
  },

  async removeCalendarDay(req: Request, res: Response) {
    await excursionsCalendarService.removeCalendarDay(req.params.id as string, req.params.dayId as string);
    return ok(res, { deleted: true });
  },
};
