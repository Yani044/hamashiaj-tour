export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 400, code = "BAD_REQUEST", details?: unknown) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static notFound(message = "Recurso no encontrado") {
    return new AppError(message, 404, "NOT_FOUND");
  }

  static unauthorized(message = "No autorizado") {
    return new AppError(message, 401, "UNAUTHORIZED");
  }

  static forbidden(message = "Acceso prohibido") {
    return new AppError(message, 403, "FORBIDDEN");
  }

  static conflict(message = "Conflicto con el estado actual") {
    return new AppError(message, 409, "CONFLICT");
  }

  static validation(message = "Datos inválidos", details?: unknown) {
    return new AppError(message, 422, "VALIDATION_ERROR", details);
  }
}
