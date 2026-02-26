import { StatusCodes } from "http-status-codes";
import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catch-async";
import * as authService from "./auth.service";

export const register = catchAsync(async (req: Request, res: Response) => {
  const result = await authService.register(req.body);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: {
      user: {
        id: result.user.id,
        email: result.user.email,
        role: result.user.role
      },
      token: result.token
    }
  });
});

export const login = catchAsync(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  res.status(StatusCodes.OK).json({
    success: true,
    data: {
      user: {
        id: result.user.id,
        email: result.user.email,
        role: result.user.role
      },
      token: result.token
    }
  });
});
