import type { UpsertDestinationInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { uniqueSlug } from "../../shared/slugify";

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.destination.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

export const destinationsService = {
  async list(featuredOnly = false) {
    return prisma.destination.findMany({
      where: featuredOnly ? { featured: true } : undefined,
      orderBy: [{ order: "asc" }, { name: "asc" }],
    });
  },

  async getBySlug(slug: string) {
    const destination = await prisma.destination.findUnique({ where: { slug } });
    if (!destination) throw AppError.notFound("Destino no encontrado");
    return destination;
  },

  async getById(id: string) {
    const destination = await prisma.destination.findUnique({ where: { id } });
    if (!destination) throw AppError.notFound("Destino no encontrado");
    return destination;
  },

  async create(input: UpsertDestinationInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.destination.create({ data: { ...input, slug } });
  },

  async update(id: string, input: UpsertDestinationInput) {
    await this.getById(id);
    return prisma.destination.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.destination.delete({ where: { id } });
  },
};
