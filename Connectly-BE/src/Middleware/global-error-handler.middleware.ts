import type { NextFunction, Request, Response } from "express";

interface IError extends Error {
  status: number;
  data: object;
  code: string;
  source: string;
}

const globalErrorHandler = (
  err: IError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    code: err.code,
    data: err.data,
    source: err.source,
  });
};

export const NotRouteHandle = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
    method: req.method,
    path: req.originalUrl,
  });
};

export default globalErrorHandler;
