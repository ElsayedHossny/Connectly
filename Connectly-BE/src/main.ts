import express from "express";

import type { NextFunction, Request, Response } from "express";
import {
  authController,
  commentController,
  postController,
  userController,
} from "./Modules";
import { envConfig } from "./Config/env.config";
import globalErrorHandler, {
  NotRouteHandle,
} from "./Middleware/global-error-handler.middleware";
import dbConnection from "./DB/db.connect";
import { redisConnection } from "./common/Clients/redis.client";
import { EmailConnection } from "./common/Clients/email.client";
import cors from "cors";

const port = envConfig.app.port;

const app = express();

function ServicesConnection() {
  dbConnection();
  redisConnection();
  EmailConnection();
}

function InitializeGlobalMiddleWare(app: express.Application) {
  app.set("trust proxy", true);
  app.use(cors(), express.json());
}

function InitializeController(app: express.Application) {
  // health
  app.all("/", (req: Request, res: Response, next: NextFunction) => {
    res.json({ mesage: "Elsayed " });
  });
  // authController
  app.use("/auth", authController);
  // userController
  app.use("/user", userController);
  // postController
  app.use("/post", postController);
  // commentController
  app.use("/comment", commentController);
  // 404 Not Route Handler
  app.use(NotRouteHandle);
  // global handle middleware
  app.use(globalErrorHandler);
}

ServicesConnection();
InitializeGlobalMiddleWare(app);
InitializeController(app);

const server = app.listen(port, () => {
  console.log(`Server is running on port: 3000`);
});

server.on("error", (error) => {
  console.error("Server startup error:", error);
});
