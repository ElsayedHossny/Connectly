/**
 * 1- user login then
 * 2- data login enter validation middleware if true continue then
 * 3- create token and send token to front-end in request
 *
 * * get user profile
 * 1- get token and verify authentication middleware
 * 2- req.authUser =userData include (role)
 *
 * * Authorization middleware
 * logInUserRole = req.authUser.role
 * after this i access to role make things
 */

import { NextFunction, Request, Response } from "express";
import { ForbiddenException } from "../common/Utils/Error/exception.error.js";
import { IAuth } from "../common/Types/interface.type.js";
import { roleEnum } from "../common/Types/enum.type.js";

export const authorization = (roles: roleEnum[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authenticationReq = req as IAuth;
    const loggedInUserRole: roleEnum = authenticationReq.authUser.role;
    // loggedInUserRole return Error if we don't go to Authentication After Authorization
    if (!roles.includes(loggedInUserRole)) {
      throw new ForbiddenException(
        "You are not authorized to access this resource",
        {
          data: {
            requiredRoles: roles[0],
            currentRole: authenticationReq.authUser.role,
          },
        },
      );
    }
    next();
  };
};
