import type { Request, Response } from "express";
import { created, ok } from "../../shared/apiResponse";
import { groupTripsService } from "./group-trips.service";
import { groupTripsItineraryService } from "./group-trips.itinerary.service";

export const groupTripsController = {
  async listFeaturedPublic(req: Request, res: Response) {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const groupTrips = await groupTripsService.listFeaturedPublic(limit);
    return ok(res, groupTrips);
  },

  async listAdmin(req: Request, res: Response) {
    const result = await groupTripsService.listAdmin(req.query as never);
    return ok(res, result);
  },

  async getBySlug(req: Request, res: Response) {
    const groupTrip = await groupTripsService.getBySlug(req.params.slug as string);
    return ok(res, groupTrip);
  },

  async getById(req: Request, res: Response) {
    const groupTrip = await groupTripsService.getById(req.params.id as string);
    return ok(res, groupTrip);
  },

  async create(req: Request, res: Response) {
    const groupTrip = await groupTripsService.create(req.body);
    return created(res, groupTrip);
  },

  async update(req: Request, res: Response) {
    const groupTrip = await groupTripsService.update(req.params.id as string, req.body);
    return ok(res, groupTrip);
  },

  async remove(req: Request, res: Response) {
    await groupTripsService.remove(req.params.id as string);
    return ok(res, { deleted: true });
  },

  async duplicate(req: Request, res: Response) {
    const groupTrip = await groupTripsService.duplicate(req.params.id as string);
    return created(res, groupTrip);
  },

  async setStatus(req: Request, res: Response) {
    const groupTrip = await groupTripsService.setStatus(req.params.id as string, req.body.status);
    return ok(res, groupTrip);
  },

  async setFeatured(req: Request, res: Response) {
    const groupTrip = await groupTripsService.setFeatured(req.params.id as string, req.body.featured);
    return ok(res, groupTrip);
  },

  async listItinerary(req: Request, res: Response) {
    const days = await groupTripsItineraryService.list(req.params.id as string);
    return ok(res, days);
  },

  async addItineraryDay(req: Request, res: Response) {
    const day = await groupTripsItineraryService.add(req.params.id as string, req.body);
    return created(res, day);
  },

  async updateItineraryDay(req: Request, res: Response) {
    const day = await groupTripsItineraryService.update(req.params.id as string, req.params.dayId as string, req.body);
    return ok(res, day);
  },

  async removeItineraryDay(req: Request, res: Response) {
    await groupTripsItineraryService.remove(req.params.id as string, req.params.dayId as string);
    return ok(res, { deleted: true });
  },
};
