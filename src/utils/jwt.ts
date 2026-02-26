import jwt from "jsonwebtoken";
import type { Role } from "../types/role";
import { env } from "../config/env";

type TokenPayload = {
  sub: string;
  role: Role;
};

export const signAccessToken = (payload: TokenPayload) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]
  });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
};
