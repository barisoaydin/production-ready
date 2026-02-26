import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/app-error";
import { logger } from "../config/logger";

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new AppError("Route not found", StatusCodes.NOT_FOUND));
};

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const isOperational = err instanceof AppError;
  const statusCode = isOperational ? err.statusCode : StatusCodes.INTERNAL_SERVER_ERROR;
  const message = isOperational ? err.message : "Internal Server Error";

  if (!isOperational) {
    logger.error("Unhandled error", err);
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};
