import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/app-error.js";

type RequestPart = "body" | "query" | "params";

export const validate = (
  schema: ZodType,
  part: RequestPart = "body",
): RequestHandler => {
  return (req, _res, next) => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => `${issue.path.join(".") || part}: ${issue.message}`)
        .join(", ");

      next(new AppError(400, true, message));
      return;
    }

    if (part === "body") {
      req.body = result.data;
    }

    next();
  };

};