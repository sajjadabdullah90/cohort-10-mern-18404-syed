import type { ErrorRequestHandler } from "express";
import { HttpError } from "../utils/HttpError.js";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error instanceof HttpError ? error.statusCode : 500;
  const message =
    error instanceof HttpError
      ? error.message
      : statusCode < 500 && error instanceof Error
        ? error.message
        : "An unexpected error occurred.";

  if (statusCode >= 500) {
    console.error("Unhandled request error:", error);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
