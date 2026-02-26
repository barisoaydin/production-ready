import { z } from "zod";

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(150),
    content: z.string().min(3)
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const listPostSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10)
  }),
  params: z.object({}).optional()
});

export const adminListPostSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    title: z.string().optional(),
    authorEmail: z.string().optional()
  }),
  params: z.object({}).optional()
});

export const adminCreatePostSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(150),
    content: z.string().min(3),
    authorId: z.string().uuid().optional()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const adminDeletePostSchema = z.object({
  body: z.object({}).optional(),
  query: z.object({}).optional(),
  params: z.object({
    id: z.string().uuid()
  })
});
