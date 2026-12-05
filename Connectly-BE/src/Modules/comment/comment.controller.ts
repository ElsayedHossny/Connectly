import Router from "express";

import type { NextFunction, Request, Response } from "express";

import * as commentServices from "./comment.service";
const commentRouter = Router();

commentRouter.get("/", (req: Request, res: Response, next: NextFunction) => {
  const ss = commentServices.create();
  res.status(200).json({ message: "comment", ss });
});

export default commentRouter;
