import { Router } from "express";
import { getUsers, getUserById, createUser, getCurrentUser, updateUserAvatar } from "../controllers/users.js";

const userRouter = Router();

userRouter.get("/", getUsers);
userRouter.get("/me", getCurrentUser);
userRouter.get("/:id", getUserById);
userRouter.post("/", createUser);
userRouter.patch("/me/avatar", updateUserAvatar);

export { userRouter };