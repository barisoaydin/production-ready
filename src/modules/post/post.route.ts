import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.middleware";
import { parsePagination } from "../../middlewares/pagination.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { ROLES } from "../../types/role";
import * as postController from "./post.controller";
import {
	adminCreatePostSchema,
	adminDeletePostSchema,
	adminListPostSchema,
	createPostSchema,
	listPostSchema
} from "./post.validation";

const router = Router();

router.post("/", requireAuth, validate(createPostSchema), postController.createPost);
router.get("/", requireAuth, parsePagination, validate(listPostSchema), postController.listPosts);
router.get(
	"/admin",
	requireAuth,
	requireRole(ROLES.ADMIN),
	parsePagination,
	validate(adminListPostSchema),
	postController.listPostsAdmin
);
router.post(
	"/admin",
	requireAuth,
	requireRole(ROLES.ADMIN),
	validate(adminCreatePostSchema),
	postController.createPostAdmin
);
router.delete(
	"/:id",
	requireAuth,
	requireRole(ROLES.ADMIN),
	validate(adminDeletePostSchema),
	postController.deletePostAdmin
);

export default router;
