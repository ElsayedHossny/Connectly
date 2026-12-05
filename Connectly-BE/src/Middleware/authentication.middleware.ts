import { NextFunction, Request, Response } from "express";
import { UnauthorizedException } from "../common/Utils/Error/exception.error.js";
import { TokenTypeEnum } from "../common/Types/enum.type.js";
import TokenService from "../common/Services/token.service";
import { IAuth } from "../common/Types/interface.type.js";

// Create a user repository instance

const tokenService = new TokenService();

export const authentication = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // 1. Get the Authorization header from the request not (authentication)
  const { authorization } = req.headers;

  // 2. Check if the Authorization header exists
  if (!authorization) {
    throw new UnauthorizedException("Authorization header is missing");
  }

  // 3. Extract the Bearer prefix and the JWT token
  // Expected format: "Bearer <token>"
  const [prefix, token] = authorization.split(" ");

  // 4. Validate the Bearer prefix and ensure the token exists
  if (prefix !== "Bearer" || !token) {
    throw new UnauthorizedException("Invalid Bearer token format");
  }

  const { user, decodedDataToken } = await tokenService.decodeToken({
    token,
    tokenType: TokenTypeEnum.ACCESS,
  });

  const authenticationRequest = req as IAuth;

  // 8. Attach the authenticated user to the request object
  authenticationRequest.authUser = user;
  // access token information
  authenticationRequest.decodeUserData = decodedDataToken;

  // 9. Pass control to the next middleware or route handler
  next();
};
