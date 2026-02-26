import { z } from "zod";
import { ROLES } from "../../types/role";

export const listUsersSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    email: z.string().optional(),
    role: z.enum([ROLES.ADMIN, ROLES.USER]).optional()
  }),
  params: z.object({}).optional()
});

export const createUserSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum([ROLES.ADMIN, ROLES.USER]).default(ROLES.USER)
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const deleteUserSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({}).optional(),
  params: z.object({
    id: z.string().uuid()
  })
});
