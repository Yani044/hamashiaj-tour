import { describe, expect, it } from "vitest";
import { AppError } from "./AppError";

describe("AppError factory methods", () => {
  it("notFound maps to 404", () => {
    const err = AppError.notFound();
    expect(err.statusCode).toBe(404);
    expect(err.code).toBe("NOT_FOUND");
  });

  it("unauthorized maps to 401", () => {
    const err = AppError.unauthorized();
    expect(err.statusCode).toBe(401);
    expect(err.code).toBe("UNAUTHORIZED");
  });

  it("forbidden maps to 403", () => {
    const err = AppError.forbidden();
    expect(err.statusCode).toBe(403);
    expect(err.code).toBe("FORBIDDEN");
  });

  it("conflict maps to 409", () => {
    const err = AppError.conflict();
    expect(err.statusCode).toBe(409);
    expect(err.code).toBe("CONFLICT");
  });

  it("validation maps to 422 and carries details", () => {
    const err = AppError.validation("Datos inválidos", { field: "email" });
    expect(err.statusCode).toBe(422);
    expect(err.code).toBe("VALIDATION_ERROR");
    expect(err.details).toEqual({ field: "email" });
  });

  it("preserves the custom message", () => {
    const err = AppError.notFound("Alojamiento no encontrado");
    expect(err.message).toBe("Alojamiento no encontrado");
  });
});
