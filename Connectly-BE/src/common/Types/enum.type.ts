export enum genderEnum {
  MALE = "Male",
  FEMALE = "Female",
}

export enum roleEnum {
  USER = "user",
  ADMIN = "admin",
  SUPERADMIN = "superadmin",
}

export enum TokenTypeEnum {
  ACCESS = "access",
  REFRESH = "refresh",
}

export const allowedExtensions = {
  image: ["png", "jpeg", "heic"],
  vedio: ["mp4"],
  application: ["pdf", "xlxs"],
};

export const normalizedExt = {
  jpeg: "jpg",
  jpe: "jpg",
};

export enum providersEnum {
  SYSTEM = "system",
  GOOGLE = "google",
}

export enum TypeSenderReceiverEnum {
  RECEIVER = "0",
  SENDER = "1",
  BOTH = "2",
}

export enum requestStatusEnum {
  PENDING = "pending",
  REJECTED = "rejected",
  ACCEPTED = "accepted",
}
