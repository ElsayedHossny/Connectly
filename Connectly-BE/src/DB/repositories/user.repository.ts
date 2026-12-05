import { BaseRepository } from "./base.repository";
import userModel from "../models/user.model";
import { IUser } from "../../common/Types/interface.type";

export class userRepository extends BaseRepository<IUser> {
  constructor() {
    super(userModel);
  }
}
