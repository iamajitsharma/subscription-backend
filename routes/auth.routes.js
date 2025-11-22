import { Router } from "express";
import { signUp, signIn } from "../controllers/auth.controller.js";

const authRouter = Router();

//api/v1/auth/sign-up
authRouter.post("/sign-up", signUp);

authRouter.post("/sign-in", signIn);

authRouter.get("/sign-out", (req, res) => {
  res.send({ title: "Sign out Page" });
});

export default authRouter;
