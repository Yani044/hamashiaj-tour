import type { UpsertCalendarDayInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";

export const excursionsCalendarService = {
  async listCalendarDays(excursionId: string, from?: string, to?: string) {
    return prisma.calendarDay.findMany({
      where: {
        excursionId,
        date: from || to ? { gte: from ? new Date(from) : undefined, lte: to ? new Date(to) : undefined } : undefined,
      },
      orderBy: { date: "asc" },
    });
  },

  async upsertCalendarDay(excursionId: string, input: UpsertCalendarDayInput) {
    return prisma.calendarDay.upsert({
      where: { excursionId_date: { excursionId, date: new Date(input.date) } },
      create: { excursionId, date: new Date(input.date), status: input.status, priceOverride: input.priceOverride },
      update: { status: input.status, priceOverride: input.priceOverride },
    });
  },

  async removeCalendarDay(excursionId: string, calendarDayId: string) {
    const day = await prisma.calendarDay.findFirst({ where: { id: calendarDayId, excursionId } });
    if (!day) throw AppError.notFound("Día de calendario no encontrado");
    await prisma.calendarDay.delete({ where: { id: calendarDayId } });
  },
};
