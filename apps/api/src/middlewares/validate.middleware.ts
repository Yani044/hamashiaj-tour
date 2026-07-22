import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";

type ValidationTarget = "body" | "query" | "params";

export function validate(schema: ZodSchema, target: ValidationTarget = "body") {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.parse(req[target]);
    (req as Record<ValidationTarget, unknown>)[target] = parsed;
    next();
  };
}
