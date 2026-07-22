import { AppError } from "./AppError";

export interface ProductFkInput {
  accommodationId?: string | null;
  excursionId?: string | null;
  groupTripId?: string | null;
  packageId?: string | null;
}

const FK_FIELDS = ["accommodationId", "excursionId", "groupTripId", "packageId"] as const;
export type ProductFkField = (typeof FK_FIELDS)[number];

export function isProductFkField(value: string): value is ProductFkField {
  return (FK_FIELDS as readonly string[]).includes(value);
}

// Evita depender de la inferencia de TypeScript sobre claves computadas de tipo unión:
// construye explícitamente el objeto `where`/`data` con una única FK poblada.
export function productFkRecord(field: ProductFkField, id: string): Record<ProductFkField, string | undefined> {
  return {
    accommodationId: field === "accommodationId" ? id : undefined,
    excursionId: field === "excursionId" ? id : undefined,
    groupTripId: field === "groupTripId" ? id : undefined,
    packageId: field === "packageId" ? id : undefined,
  };
}

// Las entidades transversales (Image, Review, Favorite, Inquiry, Promotion) usan FKs
// nullable a los 4 tipos de producto; exactamente una debe estar presente por fila.
export function assertExactlyOneProductFk(input: ProductFkInput): { field: ProductFkField; id: string } {
  const present = FK_FIELDS.filter((field) => input[field]);

  if (present.length !== 1) {
    throw AppError.validation(
      "Debe especificarse exactamente un producto (alojamiento, excursión, viaje grupal o paquete)",
    );
  }

  const field = present[0]!;
  return { field, id: input[field]! };
}
