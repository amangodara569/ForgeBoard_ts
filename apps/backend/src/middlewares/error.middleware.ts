import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/app-error.js";

export const ErrorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof AppError) {
    //what does instanceof means here?
    //it is a JavaScript operator that checks if an object is an instance of a particular class or constructor function.
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  console.error("Unhandled error:", err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};