import dotenv from "dotenv";

// console.log("sasasasasasasa::::::", `${process.env.NODE_ENV}.env`);

// refer folder env
dotenv.config({ path: [`.${process.env.NODE_ENV}.env`, ".env"] });

export const envConfig = {
  app: {
    port: process.env.PORT,
  },

  database: {
    //mongodb://localhost:27017/Sarahah-App
    uri: process.env.DB_URI_LOCAL ?? "mongodb://127.0.0.1:27017/Social-App",
  },
  encryption: {
    key: process.env.ENCRYPTION_KEY,
    iv: parseInt(process.env.IV_LENGTH!),
  },
  jwt: {
    user: {
      access_token_secret: process.env.USER_ACCESS_TOKEN_SECRET,
      access_token_expires_in: process.env.USER_ACCESS_TOKEN_EXPIRES_IN,
      refresh_token_secret: process.env.USER_REFRESH_TOKEN_SECRET,
      refresh_token_expires_in: process.env.USER_REFRESH_TOKEN_EXPIRES_IN,
    },
    admin: {
      access_token_secret: process.env.ADMIN_ACCESS_TOKEN_SECRET,
      access_token_expires_in: process.env.ADMIN_ACCESS_TOKEN_EXPIRES_IN,
      refresh_token_secret: process.env.ADMIN_REFRESH_TOKEN_SECRET,
      refresh_token_expires_in: process.env.ADMIN_REFRESH_TOKEN_EXPIRES_IN,
    },
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  email: {
    senderEmailOtp: process.env.ADMIN_EMAIL_SENDING_OTP,
    senderPasswordOtp: process.env.ADMIN_PASSWORD_EMAIL_SENDING_OTP,
    abstractApiKey: process.env.ABSTRACT_API_KEY,
  },
  originDomains: process.env.ORIGINACCESS!.split(","),
  google: {
    clientId: process.env.WEB_GOOGLE_CLIENT_ID,
  },
  s3bucket: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "AKIAW7JK3QQ5MPDKALID",
    secretAccessKey:
      process.env.AWS_SECRET_ACCESS_KEY ?? "RVYJVTyRCFdqkZbUSRiTHiG4jzneCUE25",
    bucketName: process.env.AWS_BUCKET_NAME ?? "sayed-social-app",
    bucketRegion: process.env.AWS_REGION ?? "us-east-1",
  },
};
