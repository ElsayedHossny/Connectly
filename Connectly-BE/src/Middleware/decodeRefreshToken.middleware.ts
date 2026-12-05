import { NextFunction, Request, Response } from "express";
import { UnauthorizedException } from "../common/Utils/Error/exception.error.js";
import { TokenTypeEnum } from "../common/Types/enum.type.js";
import { IAuth } from "../common/Types/interface.type.js";
import TokenService from "../common/Services/token.service.js";

// Create a user repository instance
const tokenService = new TokenService();

export const decodeRefreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // 1. Get the Authorization header from the request not (authentication)
  const { refreshtokenhead } = req.headers;

  // 2. Check if the Authorization header exists
  if (!refreshtokenhead || typeof refreshtokenhead !== "string") {
    throw new UnauthorizedException("Invalid refresh token header");
  }

  // 3. Extract the Bearer prefix and the JWT token
  // Expected format: "Bearer <token>"
  const [prefix, token] = refreshtokenhead.split(" ");

  // 4. Validate the Bearer prefix and ensure the token exists
  if (prefix !== "Bearer" || !token) {
    throw new UnauthorizedException("Invalid Bearer token format");
  }

  const { user, decodedDataToken } = await tokenService.decodeToken({
    token,
    tokenType: TokenTypeEnum.REFRESH,
  });

  const decodeRefresh = req as IAuth;

  decodeRefresh.UserData = user;
  // Refresh token information
  decodeRefresh.refreshTokenData = decodedDataToken;

  // 9. Pass control to the next middleware or route handler
  next();
};
