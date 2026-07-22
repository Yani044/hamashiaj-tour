import type { UpsertCalendarDayInput, UpsertSeasonInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";

export const accommodationsCalendarService = {
  async listSeasons(accommodationId: string) {
    return prisma.season.findMany({ where: { accommodationId }, orderBy: { startDate: "asc" } });
  },

  async addSeason(accommodationId: string, input: UpsertSeasonInput) {
    return prisma.season.create({ data: { ...input, accommodationId } });
  },

  async updateSeason(accommodationId: string, seasonId: string, input: UpsertSeasonInput) {
    const season = await prisma.season.findFirst({ where: { id: seasonId, accommodationId } });
    if (!season) throw AppError.notFound("Temporada no encontrada");
    return prisma.season.update({ where: { id: seasonId }, data: input });
  },

  async removeSeason(accommodationId: string, seasonId: string) {
    const season = await prisma.season.findFirst({ where: { id: seasonId, accommodationId } });
    if (!season) throw AppError.notFound("Temporada no encontrada");
    await prisma.season.delete({ where: { id: seasonId } });
  },

  async listCalendarDays(accommodationId: string, from?: string, to?: string) {
    return prisma.calendarDay.findMany({
      where: {
        accommodationId,
        date: from || to ? { gte: from ? new Date(from) : undefined, lte: to ? new Date(to) : undefined } : undefined,
      },
      orderBy: { date: "asc" },
    });
  },

  async upsertCalendarDay(accommodationId: string, input: UpsertCalendarDayInput) {
    return prisma.calendarDay.upsert({
      where: { accommodationId_date: { accommodationId, date: new Date(input.date) } },
      create: { accommodationId, date: new Date(input.date), status: input.status, priceOverride: input.priceOverride },
      update: { status: input.status, priceOverride: input.priceOverride },
    });
  },

  async removeCalendarDay(accommodationId: string, calendarDayId: string) {
    const day = await prisma.calendarDay.findFirst({ where: { id: calendarDayId, accommodationId } });
    if (!day) throw AppError.notFound("Día de calendario no encontrado");
    await prisma.calendarDay.delete({ where: { id: calendarDayId } });
  },
};
