import { Router } from "express";

import type { NextFunction, Request, Response } from "express";

import * as postServices from "./post.service";

const postRouter = Router({ strict: true, caseSensitive: true });

postRouter.get("/", (req: Request, res: Response, next: NextFunction) => {
  const ss = postServices.create();
  res.status(200).json({ message: "posts", ss });
});

export default postRouter;
