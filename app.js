import express from "express";
import { PORT } from "./config/env.js";
import connectToDB from "./database/mongodb.js";
import authRouter from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.routes.js";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js";
import subcriptionRouter from "./routes/subscription.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/subscriptions", subcriptionRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use(errorMiddleware);
app.use(arcjetMiddleware);

app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);

  await connectToDB();
});

export default app;
