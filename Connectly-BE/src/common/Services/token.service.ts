import jwt from "jsonwebtoken";

import { OAuth2Client } from "google-auth-library";
import {
  IDecodeTokenPayload,
  IGenerateSecretAndExpiresInToken,
  IGenerateTokenPayload,
  IJwtConfig,
  ISignature,
  IVerifyTokenPayload,
  IVerifyTokenResponse,
  TokenExpiresKey,
  TokenSecretKey,
} from "../Types/interface.type.js";
import { roleEnum, TokenTypeEnum } from "../Types/enum.type.js";
import { envConfig } from "../../Config/env.config";
import {
  BadRequestException,
  UnauthorizedException,
} from "../Utils/Error/exception.error";
import { userRepository } from "../../DB/repositories/user.repository.js";
import { Types } from "mongoose";
import RedisService from "../Services/redis.service.js";

const { user: userEnvConfig, admin: adminEnvConfig }: IJwtConfig =
  envConfig.jwt;

class TokenService {
  private userRepo = new userRepository();
  private redisService = new RedisService();
  // why we use functions single source of truth

  generateToken = ({
    payload,
    secret,
    options,
  }: IGenerateTokenPayload): string => {
    return jwt.sign(payload, secret, options);
  };

  verifyToken = ({
    token,
    secret,
    options,
  }: IVerifyTokenPayload): IVerifyTokenResponse => {
    return jwt.verify(token, secret, options);
  };
  ////////////////////////////////////////////////////////////////////////////////////////

  VerifyGoogleToken = async (token: string) => {
    const client = new OAuth2Client();
    const audience = envConfig.google.clientId;

    if (!audience) {
      throw new BadRequestException("Google client ID is not configured");
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new BadRequestException("Invalid token payload", {
        data: {
          field: "payload",
          reason: "Missing required claim",
        },
      });
    }

    return payload;
  };

  decodeTokenOnly = ({
    token,
    options,
  }: {
    token: string;
    options: jwt.DecodeOptions;
  }) => {
    const decodeToken = jwt.decode(token, options);

    if (!decodeToken) {
      throw new BadRequestException("Invalid token payload", {
        data: { field: "role", reason: "Missing required claim" },
      });
    }
    return decodeToken;
  };

  decodeToken = async ({
    token,
    tokenType = TokenTypeEnum.ACCESS,
    options,
  }: IDecodeTokenPayload) => {
    const decodeToken = jwt.decode(token, options);

    const role = (decodeToken as { role: string }).role;

    if (!decodeToken || !role) {
      throw new BadRequestException("Invalid token payload", {
        data: {
          field: "role",
          reason: "Missing required claim",
        },
      });
    }

    const { secret } = this.generateSecretAndExpiresInToken({
      tokenType,
      role,
    });
    // console.log("secret", secret);

    const decodedData = this.verifyToken({ token, secret });

    const jti = (decodedData as { jti: string }).jti;

    const isTokenBlockList = await this.redisService.getRedis(
      `bl_${tokenType}_${jti}`,
    );
    if (isTokenBlockList) {
      throw new UnauthorizedException("Token is Revoked...please login again", {
        data: {
          message: "This token is revoked, try to re-login",
          statusCode: 401,
          errorCode: "UNAUTHORIZED",
          data: null,
        },
      });
    }

    const _id = (decodedData as { _id: Types.ObjectId })._id;
    const user = await this.userRepo.findDocumentById({ _id });

    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    return { user, decodedDataToken: decodeToken };
  };

  // generate secret and expiration time
  generateSecretAndExpiresInToken = ({
    tokenType,
    role,
  }: IGenerateSecretAndExpiresInToken): {
    secret: string;
    expiresIn: string;
  } => {
    const tokenSecretType: TokenSecretKey = `${tokenType}_token_secret`;
    const expirationTime: TokenExpiresKey = `${tokenType}_token_expires_in`;

    let config: ISignature;

    switch (role) {
      case roleEnum.USER:
        config = userEnvConfig;
        break;

      case roleEnum.ADMIN:
        config = adminEnvConfig;
        break;

      default:
        throw new Error("Role is not correct");
    }

    const secret = config[tokenSecretType];
    const expiresIn = config[expirationTime];

    if (!secret || !expiresIn) {
      throw new Error("JWT configuration is missing");
    }

    return { secret, expiresIn };
  };
}

export default TokenService;
