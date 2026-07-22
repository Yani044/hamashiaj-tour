import { Badge } from "@/components/ui/badge";

const LABELS: Record<string, string> = {
  DRAFT: "Borrador",
  PUBLISHED: "Publicado",
  HIDDEN: "Oculto",
  OPEN: "Abierto",
  FULL: "Completo",
  CLOSED: "Cerrado",
  NEW: "Nueva",
  CONTACTED: "Contactada",
};

const VARIANTS: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  DRAFT: "outline",
  PUBLISHED: "default",
  HIDDEN: "secondary",
  OPEN: "default",
  FULL: "secondary",
  CLOSED: "destructive",
  NEW: "default",
  CONTACTED: "secondary",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={VARIANTS[status] ?? "outline"}>{LABELS[status] ?? status}</Badge>;
}
