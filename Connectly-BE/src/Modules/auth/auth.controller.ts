import { Router } from "express";

import type { NextFunction, Request, Response } from "express";
import authService from "./auth.service";
import { responseFormatter } from "../../Middleware/response-formatter.middleware";

const authRouter = Router({ strict: true, caseSensitive: true });

authRouter.get("/", async (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: "Authentication" });
});

authRouter.post(
  "/signup",
  responseFormatter(async (req: Request, res: Response, next: NextFunction) => {
    const { body } = req;

    const newUser = await authService.signUp(body);

    return { statusCode: 201, message: "signUp Successfully ", data: newUser };
  }),
);

authRouter.post(
  "/signin",
  responseFormatter(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const user = await authService.LogIn({ email, password });
    return { statusCode: 200, message: "signIn Successfully ", data: user };
  }),
);

export default authRouter;
