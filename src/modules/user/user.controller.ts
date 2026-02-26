import { StatusCodes } from "http-status-codes";
import type { Request, Response } from "express";
import { prisma } from "../../db/prisma";
import { catchAsync } from "../../utils/catch-async";
import { AppError } from "../../utils/app-error";
import { hashPassword } from "../../utils/password";

export const me = catchAsync(async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, email: true, role: true, createdAt: true }
  });

  res.status(StatusCodes.OK).json({ success: true, data: user });
});

export const listUsers = catchAsync(async (req: Request, res: Response) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);
  const skip = (page - 1) * limit;

  const email = typeof req.query.email === "string" ? req.query.email : undefined;
  const role = typeof req.query.role === "string" ? req.query.role : undefined;

  const where = {
    ...(email ? { email: { contains: email } } : {}),
    ...(role ? { role } : {})
  };

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      select: { id: true, email: true, role: true, passwordHash: true, createdAt: true },
      orderBy: { createdAt: "desc" }
    }),
    prisma.user.count({ where })
  ]);

  res.status(StatusCodes.OK).json({
    success: true,
    data: users,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
});

export const createUser = catchAsync(async (req: Request, res: Response) => {
  const exists = await prisma.user.findUnique({ where: { email: req.body.email } });
  if (exists) {
    throw new AppError("Email already exists", StatusCodes.CONFLICT);
  }

  const user = await prisma.user.create({
    data: {
      email: req.body.email,
      passwordHash: await hashPassword(req.body.password),
      role: req.body.role
    },
    select: { id: true, email: true, role: true, passwordHash: true, createdAt: true }
  });

  await prisma.auditLog.create({
    data: {
      action: "ADMIN_CREATE_USER",
      userId: req.user!.id,
      meta: JSON.stringify({ createdUserId: user.id })
    }
  });

  res.status(StatusCodes.CREATED).json({ success: true, data: user });
});

export const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  if (id === req.user!.id) {
    throw new AppError("Kendini silemezsin", StatusCodes.BAD_REQUEST);
  }

  const exists = await prisma.user.findUnique({ where: { id } });
  if (!exists) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND);
  }

  await prisma.user.delete({ where: { id } });

  await prisma.auditLog.create({
    data: {
      action: "ADMIN_DELETE_USER",
      userId: req.user!.id,
      meta: JSON.stringify({ deletedUserId: id })
    }
  });

  res.status(StatusCodes.OK).json({ success: true, message: "User deleted" });
});
