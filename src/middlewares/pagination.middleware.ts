import type { NextFunction, Request, Response } from "express";

export const parsePagination = (req: Request, _res: Response, next: NextFunction) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);

  req.query.page = String(page);
  req.query.limit = String(limit);
  next();
};
