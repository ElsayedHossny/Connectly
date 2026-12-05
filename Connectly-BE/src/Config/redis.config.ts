import { envConfig } from "./env.config.js";

const redisUrl = envConfig.redis.url;

if (!redisUrl) {
  throw new Error("REDIS_URL is missing");
}

export const redisConfig = {
  url: redisUrl,
};
