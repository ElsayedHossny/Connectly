import { RedisArgument } from "redis";
import { client } from "../Clients/redis.client.js";
import { ISetRedis } from "../Types/interface.type.js";

class RedisService {
  setRedis = ({ key, value, options }: ISetRedis): Promise<string | null> => {
    return client.set(key, value, options);
  };

  getRedis = (key: RedisArgument): Promise<string | null> => {
    return client.get(key);
  };

  delRedis = (key: RedisArgument): Promise<number> => {
    return client.del(key);
  };

  calculationTTL = (expiration: number): number => {
    const currentdate = Math.floor(Date.now() / 1000);
    return expiration - currentdate;
  };
}

export default RedisService;
