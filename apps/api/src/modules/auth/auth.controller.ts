import type { Request, Response } from "express";
import { isProd } from "../../config/env";
import { ok } from "../../shared/apiResponse";
import { authService } from "./auth.service";

const REFRESH_COOKIE = "refreshToken";
const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: isProd,
  sameSite: "lax" as const,
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const authController = {
  async login(req: Request, res: Response) {
    const { accessToken, refreshToken, user } = await authService.login(req.body);
    res.cookie(REFRESH_COOKIE, refreshToken, REFRESH_COOKIE_OPTIONS);
    return ok(res, { accessToken, user });
  },

  async refresh(req: Request, res: Response) {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];
    if (!refreshToken) {
      return res.status(401).json({ success: false, error: { message: "No hay sesión activa", code: "UNAUTHORIZED" } });
    }
    const { accessToken } = await authService.refresh(refreshToken);
    return ok(res, { accessToken });
  },

  async logout(_req: Request, res: Response) {
    res.clearCookie(REFRESH_COOKIE, { path: "/api/auth" });
    return ok(res, { loggedOut: true });
  },

  async me(req: Request, res: Response) {
    return ok(res, { user: req.user });
  },
};
