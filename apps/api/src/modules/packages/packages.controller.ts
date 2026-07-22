import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { packagesItineraryService } from "./packages.itinerary.service";
import { packagesService } from "./packages.service";

export const packagesController = {
  async listFeaturedPublic(req: Request, res: Response) {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const packages = await packagesService.listFeaturedPublic(limit);
    return ok(res, packages);
  },

  async listAdmin(req: Request, res: Response) {
    const result = await packagesService.listAdmin(req.query as never);
    return ok(res, result);
  },

  async getBySlug(req: Request, res: Response) {
    const pkg = await packagesService.getBySlug(req.params.slug as string);
    return ok(res, pkg);
  },

  async getById(req: Request, res: Response) {
    const pkg = await packagesService.getById(req.params.id as string);
    return ok(res, pkg);
  },

  async create(req: Request, res: Response) {
    const pkg = await packagesService.create(req.body);
    return created(res, pkg);
  },

  async update(req: Request, res: Response) {
    const pkg = await packagesService.update(req.params.id as string, req.body);
    return ok(res, pkg);
  },

  async remove(req: Request, res: Response) {
    await packagesService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },

  async duplicate(req: Request, res: Response) {
    const pkg = await packagesService.duplicate(req.params.id as string);
    return created(res, pkg);
  },

  async setStatus(req: Request, res: Response) {
    const pkg = await packagesService.setStatus(req.params.id as string, req.body.status);
    return ok(res, pkg);
  },

  async setFeatured(req: Request, res: Response) {
    const pkg = await packagesService.setFeatured(req.params.id as string, req.body.featured);
    return ok(res, pkg);
  },

  async listItinerary(req: Request, res: Response) {
    const days = await packagesItineraryService.list(req.params.id as string);
    return ok(res, days);
  },

  async addItineraryDay(req: Request, res: Response) {
    const day = await packagesItineraryService.add(req.params.id as string, req.body);
    return created(res, day);
  },

  async updateItineraryDay(req: Request, res: Response) {
    const day = await packagesItineraryService.update(req.params.id as string, req.params.dayId as string, req.body);
    return ok(res, day);
  },

  async removeItineraryDay(req: Request, res: Response) {
    await packagesItineraryService.remove(req.params.id as string, req.params.dayId as string);
    return ok(res, { deleted: true });
  },
};
