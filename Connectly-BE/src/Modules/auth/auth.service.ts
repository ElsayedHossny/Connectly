import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from "../../common/Utils/Error/exception.error";
import { userRepository } from "../../DB/repositories/user.repository";
import { logInBody, signUpBody } from "./auth.dto";
import securityService from "../../common/Services/security.service";
import crypto from "crypto";
import RedisService from "../../common/Services/redis.service";
import { emailService, emitter } from "../../common/Services/email.service";
import TokenService from "../../common/Services/token.service";
import { TokenTypeEnum } from "../../common/Types/enum.type";
import { v4 as uuid } from "uuid";
import { SignOptions } from "jsonwebtoken";
class AuthenticationService {
  private authRepo = new userRepository();
  private redisRepo = new RedisService();
  private tokenService = new TokenService();

  signUp = async (body: signUpBody) => {
    const { firstName, lastName, email, password, gender, age, phone, role } =
      body;
    // 1- check if email exist

    const isExist = await this.authRepo.findOneDocument({
      filters: { email },
    });

    if (isExist) {
      throw new ConflictException("Email already exists", {
        data: {
          error: "Email Conflict",
        },
      });
    }

    /** make (phoneEncryption & hashPassword) in Hook */
    // const phoneEncryption = securityService.encryptionSymmetric(phone);
    // const hashPassword = await securityService.hash_argon2(password);

    //sending otp
    const OTP = crypto.randomInt(100000, 1000000).toString();

    const hashOTP = await securityService.hashBcrypt(OTP, 10);
    await this.redisRepo.setRedis({
      key: `email_verification:${email}`,
      value: hashOTP,
      options: { EX: 300 },
    });

    //////////////////////////////////////////////////////////////////////
    // ValidateReceiveEmailisExistorDummy : (abstractapi)
    // const validation = await emailService.validateEmail(email);
    // if (
    //   validation.email_deliverability.status === "undeliverable" &&
    //   validation.email_deliverability.status_detail === "invalid_mailbox"
    // ) {
    //   throw new BadRequestException("Invalid email address");
    // }

    //////////////////////////////////////////////////////////////////////

    emitter.emit("sendingOTP-Event", email, OTP);
    /////////////////////
    return this.authRepo.createOneDocument({
      firstName,
      lastName,
      email,
      password,
      gender,
      age,
      phone,
      role,
    });
  };

  baseCheckLogin = async (body: logInBody) => {
    const { email, password } = body;

    const isExist = await this.authRepo.findOneDocument({ filters: { email } });

    if (!isExist) {
      throw new UnauthorizedException("Email Not Exist.");
    }

    const isPasswordCorrect = await securityService.compareTwoHashs_argon2(
      isExist.password,
      password,
    );
    if (!isPasswordCorrect) {
      throw new UnauthorizedException("Email or Password Not Correct.");
    }
    /** make (phonedecryption & hashPassword) in Hook */
    // const { phone } = isExist;
    // const decryptPhone = securityService.decryptionSymmetric(phone);
    // isExist.phone = decryptPhone;

    return isExist;
  };

  LogIn = async (body: logInBody) => {
    const result = await this.baseCheckLogin(body);

    // generate token
    const { secret, expiresIn } =
      this.tokenService.generateSecretAndExpiresInToken({
        tokenType: TokenTypeEnum.ACCESS,
        role: result.role,
      });

    const token = this.tokenService.generateToken({
      payload: {
        _id: result._id,
        email: result.email,
        role: result.role,
      },
      secret,
      options: {
        expiresIn: (expiresIn as SignOptions["expiresIn"]) ?? "15m",
        jwtid: uuid(),
      },
    });

    // generate refresh token
    const { secret: refreshsecret, expiresIn: refreshexpiresIn } =
      this.tokenService.generateSecretAndExpiresInToken({
        tokenType: TokenTypeEnum.REFRESH,
        role: result.role,
      });

    const refreshToken = this.tokenService.generateToken({
      payload: {
        _id: result._id,
        email: result.email,
        role: result.role,
      },
      secret: refreshsecret,
      options: {
        expiresIn: (refreshexpiresIn as SignOptions["expiresIn"]) ?? "15m",
        jwtid: uuid(),
      },
    });

    return { result, token, refreshToken };
    // return { token, refreshToken };
  };
}

export default new AuthenticationService();
