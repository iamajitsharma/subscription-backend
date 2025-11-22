import { Router } from "express";
import authorizeMiddleware from "../middlewares/auth.middleware.js";
import {
  createSubscription,
  getUserSubscription,
} from "../controllers/subcription.controller.js";

const subcriptionRouter = Router();

subcriptionRouter.post("/", authorizeMiddleware, createSubscription);

subcriptionRouter.get("/user/:id", authorizeMiddleware, getUserSubscription);

export default subcriptionRouter;
