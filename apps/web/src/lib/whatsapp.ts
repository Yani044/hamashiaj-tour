import type { ProductType } from "@hamashiaj/shared-types";
import { createInquiry } from "@/lib/api/inquiries";
import { formatDate } from "@/lib/format";

export interface WhatsappInquiryParams {
  productType: ProductType;
  productLabel: string;
  whatsappPhone: string;
  accommodationId?: string;
  excursionId?: string;
  groupTripId?: string;
  packageId?: string;
  checkIn?: string;
  checkOut?: string;
  passengers?: number;
}

function buildMessage(params: WhatsappInquiryParams): string {
  const lines = ["Hola.", "", `Estoy interesado en reservar:`, params.productLabel, ""];

  if (params.checkIn) lines.push(`Ingreso: ${formatDate(params.checkIn)}`);
  if (params.checkOut) lines.push(`Salida: ${formatDate(params.checkOut)}`);
  if (params.passengers) lines.push(`Pasajeros: ${params.passengers}`);

  lines.push("", "¿Podrían confirmar disponibilidad?", "", "Gracias.");
  return lines.join("\n");
}

export async function sendWhatsappInquiry(params: WhatsappInquiryParams) {
  const message = buildMessage(params);

  try {
    await createInquiry({
      productType: params.productType,
      productLabel: params.productLabel,
      accommodationId: params.accommodationId,
      excursionId: params.excursionId,
      groupTripId: params.groupTripId,
      packageId: params.packageId,
      checkIn: params.checkIn,
      checkOut: params.checkOut,
      passengers: params.passengers,
      message,
    });
  } catch (error) {
    console.error("No se pudo registrar la consulta interna", error);
  }

  const url = `https://wa.me/${params.whatsappPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
