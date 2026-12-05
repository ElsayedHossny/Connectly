import { envConfig } from "./env.config.js";

const dataBaseUrl = envConfig.database.uri;

if (!dataBaseUrl) {
  throw new Error("REDIS_URL is missing");
}

export const dbConfig = {
  uri: dataBaseUrl,
};
