import { Router } from "express";
import { getUsers, getUserById, createUser, getCurrentUser } from "../controllers/users.js";

const userRouter = Router();

userRouter.get("/", getUsers);
userRouter.get("/me", getCurrentUser);
userRouter.get("/:id", getUserById);
userRouter.post("/", createUser);

export { userRouter };