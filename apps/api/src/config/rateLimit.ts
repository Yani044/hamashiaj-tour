import rateLimit from "express-rate-limit";

export const publicApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { success: false, error: { message: "Demasiados intentos. Probá de nuevo más tarde.", code: "RATE_LIMITED" } },
});

export const writeFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: "Demasiadas solicitudes. Probá de nuevo más tarde.", code: "RATE_LIMITED" } },
});
