import { NextFunction, Request, Response } from "express";

export const responseFormatter = (handler: Function) => {
  /**
     *  async (req: Request, res: Response, next: NextFunction) => {
         const { email, password } = req.body;
         const newUser = await authService.LogIn({ email, password });
         return ({ statusCode: 200 , message: "signIn successfully ", data: newUser });
       },
     */

  return async (req: Request, res: Response, next: NextFunction) => {
    const result = await handler(req, res, next);
    // if res.headersSent exist that mean handler contain response
    if (res.headersSent) return;

    return res.status(result.statusCode || 200).json({
      success: true,
      message: result.message,
      data: result.data,
      metadata: result.metadata,
    });
  };
};
