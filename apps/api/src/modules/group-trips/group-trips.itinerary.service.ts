import type { UpsertItineraryDayInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";

export const groupTripsItineraryService = {
  async list(groupTripId: string) {
    return prisma.itineraryDay.findMany({ where: { groupTripId }, orderBy: { dayNumber: "asc" } });
  },

  async add(groupTripId: string, input: UpsertItineraryDayInput) {
    return prisma.itineraryDay.create({ data: { ...input, groupTripId } });
  },

  async update(groupTripId: string, dayId: string, input: UpsertItineraryDayInput) {
    const day = await prisma.itineraryDay.findFirst({ where: { id: dayId, groupTripId } });
    if (!day) throw AppError.notFound("Día de itinerario no encontrado");
    return prisma.itineraryDay.update({ where: { id: dayId }, data: input });
  },

  async remove(groupTripId: string, dayId: string) {
    const day = await prisma.itineraryDay.findFirst({ where: { id: dayId, groupTripId } });
    if (!day) throw AppError.notFound("Día de itinerario no encontrado");
    await prisma.itineraryDay.delete({ where: { id: dayId } });
  },
};
