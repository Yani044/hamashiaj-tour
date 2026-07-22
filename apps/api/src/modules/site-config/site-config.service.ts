import { prisma } from "../../prisma/client";
import { env } from "../../config/env";

const WHATSAPP_KEY = "whatsapp_phone";

export const siteConfigService = {
  async getWhatsappPhone() {
    const config = await prisma.siteConfig.findUnique({ where: { key: WHATSAPP_KEY } });
    return config?.value ?? env.WHATSAPP_PHONE_NUMBER;
  },

  async setWhatsappPhone(value: string) {
    const config = await prisma.siteConfig.upsert({
      where: { key: WHATSAPP_KEY },
      create: { key: WHATSAPP_KEY, value },
      update: { value },
    });
    return config.value;
  },
};
