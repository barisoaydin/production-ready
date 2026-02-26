import { StatusCodes } from "http-status-codes";
import { prisma } from "../../db/prisma";
import { AppError } from "../../utils/app-error";
import { comparePassword, hashPassword } from "../../utils/password";
import { signAccessToken } from "../../utils/jwt";
import { asRole, ROLES } from "../../types/role";

type RegisterInput = {
  email: string;
  password: string;
};

export const register = async ({ email, password }: RegisterInput) => {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    throw new AppError("Email already exists", StatusCodes.CONFLICT);
  }

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: await hashPassword(password),
      role: ROLES.USER
    }
  });

  const token = signAccessToken({ sub: user.id, role: asRole(user.role) });
  return { user, token };
};

type LoginInput = {
  email: string;
  password: string;
};

export const login = async ({ email, password }: LoginInput) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);
  }

  const isMatch = await comparePassword(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED);
  }

  const token = signAccessToken({ sub: user.id, role: asRole(user.role) });
  return { user, token };
};
