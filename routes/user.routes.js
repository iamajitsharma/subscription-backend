import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorizeMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get("/users", authorizeMiddleware, getUsers);

userRouter.get("/users/:id", authorizeMiddleware, getUser);

export default userRouter;
