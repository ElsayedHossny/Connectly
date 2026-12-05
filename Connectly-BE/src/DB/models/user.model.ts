/**
 * firstName
 * lastName
 * fullName=>virtual
 * email
 * password
 * phone
 * age
 * isEmailVerified : enum
 * profilePicture : string
 * coverPicture:[string]
 * provider : enum ex{google -github}
 * googleSub
 */

import mongoose from "mongoose";
import {
  genderEnum,
  providersEnum,
  roleEnum,
} from "../../common/Types/enum.type";
import { IUser } from "../../common/Types/interface.type";
import securityService from "../../common/Services/security.service";

const userSchema = new mongoose.Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      minLength: [3, "First name must be at least 3 characters long"],
      maxLength: [30, "First name must be at most 30 characters long"],
      trim: true,
      //   lowercase: true,
    },
    lastName: {
      type: String,
      required: true,
      minLength: [3, "Last name must be at 3 chatacters long"],
      maxLength: [30, "Last name must be at 30 chatacters long"],
      trim: true,
      //   uppercase: true,
    },
    email: {
      type: String,
      required: true,
      index: { name: "idx_email_unique", unique: true },
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: Object.values(genderEnum),
      default: genderEnum.MALE,
    },
    age: {
      type: Number,
      min: [18, "Age must be at least 18"],
      max: [100, "Age must be at most 100"],
    },
    profilePicture: String,
    coverPicture: [String],
    phone: String,
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: Object.values(roleEnum),
      default: roleEnum.USER,
    },
    googleSub: {
      type: String,
      default: null,
      index: {
        name: "google-sub-unique",
        unique: true,
        partialFilterExpression: {
          googleSub: { $type: "string" },
        },
      },
    },
    provider: {
      type: String,
      enum: Object.values(providersEnum),
      default: providersEnum.SYSTEM,
    },
  },
  {
    virtuals: {
      fullName: {
        get(this: IUser): string {
          return `${this.firstName}_${this.lastName}`;
        },
      },
    },
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: true,
  },
);

// Document Hook
userSchema.pre("save", async function () {
  const isPasswordModified = this.isModified("password");
  const isPhoneModified = this.isModified("phone");

  if (isPasswordModified)
    this.password = await securityService.hash_argon2(this.password);
  if (isPhoneModified)
    this.phone = securityService.encryptionSymmetric(this.phone);
});
// Query Hook
userSchema.post(["findOne", "find"], function (result) {
  if (result) {
    if (!Array.isArray(result)) {
      if (result.phone) {
        result.phone = securityService.decryptionSymmetric(result.phone);
      }
    } else {
      result.forEach((doc) => {
        if (doc.phone) {
          doc.phone = securityService.decryptionSymmetric(doc.phone);
        }
      });
    }
  }
});

const userModel = mongoose.model<IUser>("userModel", userSchema); //in Db store as usermodels
export default userModel;
