import type { CreateInquiryInput } from "@hamashiaj/shared-types";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { AppError } from "../../shared/AppError";
import { paginationSkipTake, toPaginated } from "../../shared/pagination";
import { assertExactlyOneProductFk, productFkRecord, type ProductFkInput } from "../../shared/productFk";

export interface InquiriesListQuery {
  status?: "NEW" | "CONTACTED" | "CLOSED";
  page: number;
  pageSize: number;
}

export const inquiriesService = {
  async create(input: CreateInquiryInput) {
    const { field, id } = assertExactlyOneProductFk(input as ProductFkInput);

    return prisma.inquiry.create({
      data: {
        productType: input.productType,
        productLabel: input.productLabel,
        checkIn: input.checkIn ? new Date(input.checkIn) : undefined,
        checkOut: input.checkOut ? new Date(input.checkOut) : undefined,
        passengers: input.passengers,
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        message: input.message,
        ...productFkRecord(field, id),
      },
    });
  },

  async listAdmin(query: InquiriesListQuery) {
    const where: Prisma.InquiryWhereInput = { status: query.status };
    const { skip, take } = paginationSkipTake(query.page, query.pageSize);

    const [items, total] = await Promise.all([
      prisma.inquiry.findMany({ where, orderBy: { createdAt: "desc" }, skip, take }),
      prisma.inquiry.count({ where }),
    ]);

    return toPaginated(items, total, query.page, query.pageSize);
  },

  async updateStatus(id: string, status: "NEW" | "CONTACTED" | "CLOSED") {
    const inquiry = await prisma.inquiry.findUnique({ where: { id } });
    if (!inquiry) throw AppError.notFound("Consulta no encontrada");
    return prisma.inquiry.update({ where: { id }, data: { status } });
  },
};
