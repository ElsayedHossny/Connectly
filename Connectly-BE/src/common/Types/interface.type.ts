import {
  DecodeOptions,
  Jwt,
  JwtPayload,
  PrivateKey,
  PublicKey,
  Secret,
  SignOptions,
  VerifyOptions,
} from "jsonwebtoken";
import {
  genderEnum,
  providersEnum,
  roleEnum,
  TokenTypeEnum,
} from "./enum.type";
import { RedisArgument, SetOptions } from "redis";
import mongoose, {
  Document,
  QueryFilter,
  QueryOptions,
  UpdateQuery,
} from "mongoose";
import { Request } from "express";

export interface IGenerateTokenPayload {
  payload: string | object | Buffer;
  secret: Secret | PrivateKey;
  options?: SignOptions;
}

export interface IVerifyTokenPayload {
  token: string;
  secret: Secret | PublicKey;
  options?: VerifyOptions;
}

export type IVerifyTokenResponse = Jwt | JwtPayload | string;

export interface IDecodeTokenPayload {
  token: string;
  tokenType: TokenTypeEnum;
  options?: DecodeOptions;
}

export interface IGenerateSecretAndExpiresInToken {
  tokenType: TokenTypeEnum;
  role: string;
}

export interface ISignature {
  access_token_secret: string | undefined;
  access_token_expires_in: string | undefined;
  refresh_token_secret: string | undefined;
  refresh_token_expires_in: string | undefined;
}

export interface IJwtConfig {
  user: ISignature;
  admin: ISignature;
}

export type TokenType = "access" | "refresh";
export type TokenSecretKey = `${TokenType}_token_secret`;
export type TokenExpiresKey = `${TokenType}_token_expires_in`;

export interface IEmailConfig {
  pool: boolean;
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string | undefined;
    pass: string | undefined;
  };
}

export interface ISetRedis {
  key: RedisArgument;
  value: number | RedisArgument;
  options?: SetOptions | undefined;
}

////////////////////////////////////// User //////////////////////////////////////////////

export interface IUser extends Document {
  // Document add _id
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  password: string;
  gender: genderEnum;
  role: roleEnum;
  phone: string;
  age: number;
  isEmailVerified: Boolean;
  profilePicture: string;
  coverPicture: [string];
  provider: providersEnum;
  googleSub: string;
}

//////////////////////////////// Base Repository ////////////////////////////////

export interface IFindOneAndUpdate<TRawDocType> {
  filter: QueryFilter<TRawDocType>;
  update: UpdateQuery<TRawDocType>;
  options?: QueryOptions<TRawDocType> | null;
}

export interface IFindByIdAndUpdate<TRawDocType> {
  id: mongoose.ObjectId | any;
  update: UpdateQuery<TRawDocType>;
  options?: QueryOptions<TRawDocType> | null;
}

export interface IFindDocument<TRawDocType> {
  filters: QueryFilter<TRawDocType>;
  options?: QueryOptions<TRawDocType>;
}

export interface IAuth extends Request {
  authUser: IUser;
  decodeUserData: IVerifyTokenResponse;
  UserData: IUser;
  refreshTokenData: IVerifyTokenResponse;
}
