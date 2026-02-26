import { StatusCodes } from "http-status-codes";
import type { Request, Response } from "express";
import { prisma } from "../../db/prisma";
import { catchAsync } from "../../utils/catch-async";
import { AppError } from "../../utils/app-error";

export const createPost = catchAsync(async (req: Request, res: Response) => {
  const post = await prisma.post.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      authorId: req.user!.id
    }
  });

  await prisma.auditLog.create({
    data: {
      action: "CREATE_POST",
      userId: req.user!.id,
      meta: JSON.stringify({ postId: post.id })
    }
  });

  res.status(StatusCodes.CREATED).json({ success: true, data: post });
});

export const listPosts = catchAsync(async (req: Request, res: Response) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      skip,
      take: limit,
      include: {
        author: {
          select: { id: true, email: true, role: true }
        }
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.post.count()
  ]);

  res.status(StatusCodes.OK).json({
    success: true,
    data: items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
});

export const listPostsAdmin = catchAsync(async (req: Request, res: Response) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);
  const skip = (page - 1) * limit;

  const title = typeof req.query.title === "string" ? req.query.title : undefined;
  const authorEmail = typeof req.query.authorEmail === "string" ? req.query.authorEmail : undefined;

  const where = {
    ...(title ? { title: { contains: title } } : {}),
    ...(authorEmail ? { author: { is: { email: { contains: authorEmail } } } } : {})
  };

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      skip,
      take: limit,
      include: {
        author: {
          select: { id: true, email: true, role: true }
        }
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.post.count({ where })
  ]);

  res.status(StatusCodes.OK).json({
    success: true,
    data: items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
});

export const createPostAdmin = catchAsync(async (req: Request, res: Response) => {
  const authorId = req.body.authorId || req.user!.id;

  const author = await prisma.user.findUnique({ where: { id: authorId }, select: { id: true } });
  if (!author) {
    throw new AppError("Author not found", StatusCodes.NOT_FOUND);
  }

  const post = await prisma.post.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      authorId
    },
    include: {
      author: {
        select: { id: true, email: true, role: true }
      }
    }
  });

  await prisma.auditLog.create({
    data: {
      action: "ADMIN_CREATE_POST",
      userId: req.user!.id,
      meta: JSON.stringify({ postId: post.id, authorId })
    }
  });

  res.status(StatusCodes.CREATED).json({ success: true, data: post });
});

export const deletePostAdmin = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const exists = await prisma.post.findUnique({ where: { id } });
  if (!exists) {
    throw new AppError("Post not found", StatusCodes.NOT_FOUND);
  }

  await prisma.post.delete({ where: { id } });

  await prisma.auditLog.create({
    data: {
      action: "ADMIN_DELETE_POST",
      userId: req.user!.id,
      meta: JSON.stringify({ postId: id })
    }
  });

  res.status(StatusCodes.OK).json({ success: true, message: "Post deleted" });
});
