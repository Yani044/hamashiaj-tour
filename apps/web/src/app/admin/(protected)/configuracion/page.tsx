"use client";

import { useEffect, useState } from "react";
import { FormSection } from "@/components/admin/FormSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminSetWhatsappPhone, getWhatsappPhone } from "@/lib/api/site-config";

export default function AdminConfigPage() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getWhatsappPhone()
      .then((r) => setPhone(r.whatsappPhone))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await adminSetWhatsappPhone(phone);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-semibold">Configuración general</h1>

      <FormSection
        title="WhatsApp"
        description="Número usado para armar el link de consultas (formato E.164 sin el signo +, ej: 5491122334455)."
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} disabled={loading} required />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={saving || loading}>
              {saving ? "Guardando…" : "Guardar"}
            </Button>
            {saved && <span className="text-sm text-muted-foreground">Guardado.</span>}
          </div>
        </form>
      </FormSection>
    </div>
  );
}
