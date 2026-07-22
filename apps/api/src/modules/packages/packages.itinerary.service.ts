import type { UpsertItineraryDayInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";

export const packagesItineraryService = {
  async list(packageId: string) {
    return prisma.itineraryDay.findMany({ where: { packageId }, orderBy: { dayNumber: "asc" } });
  },

  async add(packageId: string, input: UpsertItineraryDayInput) {
    return prisma.itineraryDay.create({ data: { ...input, packageId } });
  },

  async update(packageId: string, dayId: string, input: UpsertItineraryDayInput) {
    const day = await prisma.itineraryDay.findFirst({ where: { id: dayId, packageId } });
    if (!day) throw AppError.notFound("Día de itinerario no encontrado");
    return prisma.itineraryDay.update({ where: { id: dayId }, data: input });
  },

  async remove(packageId: string, dayId: string) {
    const day = await prisma.itineraryDay.findFirst({ where: { id: dayId, packageId } });
    if (!day) throw AppError.notFound("Día de itinerario no encontrado");
    await prisma.itineraryDay.delete({ where: { id: dayId } });
  },
};
