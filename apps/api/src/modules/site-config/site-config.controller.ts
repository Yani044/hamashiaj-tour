import type { Request, Response } from "express";
import { ok } from "../../shared/apiResponse";
import { siteConfigService } from "./site-config.service";

export const siteConfigController = {
  async getWhatsappPhone(_req: Request, res: Response) {
    const phone = await siteConfigService.getWhatsappPhone();
    return ok(res, { whatsappPhone: phone });
  },

  async setWhatsappPhone(req: Request, res: Response) {
    const phone = await siteConfigService.setWhatsappPhone(req.body.value);
    return ok(res, { whatsappPhone: phone });
  },
};
