import { genderEnum, roleEnum } from "../../common/Types/enum.type";

export type signUpBody = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: genderEnum;
  age: number;
  phone: string;
  role: roleEnum;
};

export type logInBody = {
  email: string;
  password: string;
};
