import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { accommodationsCalendarService } from "./accommodations.calendar.service";
import { accommodationsService } from "./accommodations.service";

export const accommodationsController = {
  async listFeaturedPublic(req: Request, res: Response) {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const accommodations = await accommodationsService.listFeaturedPublic(limit);
    return ok(res, accommodations);
  },

  async listAdmin(req: Request, res: Response) {
    const result = await accommodationsService.listAdmin(req.query as never);
    return ok(res, result);
  },

  async getBySlug(req: Request, res: Response) {
    const accommodation = await accommodationsService.getBySlug(req.params.slug as string);
    return ok(res, accommodation);
  },

  async getById(req: Request, res: Response) {
    const accommodation = await accommodationsService.getById(req.params.id as string);
    return ok(res, accommodation);
  },

  async create(req: Request, res: Response) {
    const accommodation = await accommodationsService.create(req.body);
    return created(res, accommodation);
  },

  async update(req: Request, res: Response) {
    const accommodation = await accommodationsService.update(req.params.id as string, req.body);
    return ok(res, accommodation);
  },

  async remove(req: Request, res: Response) {
    await accommodationsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },

  async duplicate(req: Request, res: Response) {
    const accommodation = await accommodationsService.duplicate(req.params.id as string);
    return created(res, accommodation);
  },

  async setStatus(req: Request, res: Response) {
    const accommodation = await accommodationsService.setStatus(req.params.id as string, req.body.status);
    return ok(res, accommodation);
  },

  async setFeatured(req: Request, res: Response) {
    const accommodation = await accommodationsService.setFeatured(req.params.id as string, req.body.featured);
    return ok(res, accommodation);
  },

  async listSeasons(req: Request, res: Response) {
    const seasons = await accommodationsCalendarService.listSeasons(req.params.id as string);
    return ok(res, seasons);
  },

  async addSeason(req: Request, res: Response) {
    const season = await accommodationsCalendarService.addSeason(req.params.id as string, req.body);
    return created(res, season);
  },

  async updateSeason(req: Request, res: Response) {
    const season = await accommodationsCalendarService.updateSeason(
      req.params.id as string,
      req.params.seasonId as string,
      req.body,
    );
    return ok(res, season);
  },

  async removeSeason(req: Request, res: Response) {
    await accommodationsCalendarService.removeSeason(req.params.id as string, req.params.seasonId as string);
    return ok(res, { deleted: true });
  },

  async listCalendarDays(req: Request, res: Response) {
    const days = await accommodationsCalendarService.listCalendarDays(
      req.params.id as string,
      req.query.from as string | undefined,
      req.query.to as string | undefined,
    );
    return ok(res, days);
  },

  async upsertCalendarDay(req: Request, res: Response) {
    const day = await accommodationsCalendarService.upsertCalendarDay(req.params.id as string, req.body);
    return ok(res, day);
  },

  async removeCalendarDay(req: Request, res: Response) {
    await accommodationsCalendarService.removeCalendarDay(req.params.id as string, req.params.dayId as string);
    return ok(res, { deleted: true });
  },
};
