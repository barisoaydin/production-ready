import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { ROLES } from "../../types/role";
import * as userController from "./user.controller";
import { createUserSchema, deleteUserSchema, listUsersSchema } from "./user.validation";

const router = Router();

router.get("/me", requireAuth, userController.me);
router.get("/", requireAuth, requireRole(ROLES.ADMIN), validate(listUsersSchema), userController.listUsers);
router.post("/", requireAuth, requireRole(ROLES.ADMIN), validate(createUserSchema), userController.createUser);
router.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), validate(deleteUserSchema), userController.deleteUser);

export default router;
