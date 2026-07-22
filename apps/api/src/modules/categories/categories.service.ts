import type { CategoryAppliesTo, UpsertCategoryInput } from "@hamashiaj/shared-types";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { uniqueSlug } from "../../shared/slugify";

async function slugExists(slug: string, excludeId?: string) {
  const found = await prisma.category.findFirst({ where: { slug, NOT: excludeId ? { id: excludeId } : undefined } });
  return Boolean(found);
}

export const categoriesService = {
  async list(appliesTo?: CategoryAppliesTo) {
    return prisma.category.findMany({ where: appliesTo ? { appliesTo } : undefined, orderBy: { name: "asc" } });
  },

  async getById(id: string) {
    const category = await prisma.category.findUnique({ where: { id } });
    if (!category) throw AppError.notFound("Categoría no encontrada");
    return category;
  },

  async create(input: UpsertCategoryInput) {
    const slug = await uniqueSlug(input.name, (candidate) => slugExists(candidate));
    return prisma.category.create({ data: { ...input, slug } });
  },

  async update(id: string, input: UpsertCategoryInput) {
    await this.getById(id);
    return prisma.category.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await this.getById(id);
    await prisma.category.delete({ where: { id } });
  },
};
