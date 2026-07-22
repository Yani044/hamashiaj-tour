import type { UpsertServiceInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";

export const servicesService = {
  async list() {
    return prisma.service.findMany({ orderBy: { name: "asc" } });
  },

  async getById(id: string) {
    const service = await prisma.service.findUnique({ where: { id } });
    if (!service) throw AppError.notFound("Servicio no encontrado");
    return service;
  },

  async create(input: UpsertServiceInput) {
    return prisma.service.create({ data: input });
  },

  async update(id: string, input: UpsertServiceInput) {
    await this.getById(id);
    return prisma.service.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.service.delete({ where: { id } });
  },
};
