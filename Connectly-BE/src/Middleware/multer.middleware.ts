import multer, { Multer } from "multer";
import fs from "node:fs";
import crypto from "node:crypto";
import { BadRequestException } from "../common/Utils/Error/exception.error.js";
import { allowedExtensions } from "../common/Types/enum.type.js";
import { Request } from "express";

export const multerUpload = () => {
  // Store in diskStorage
  const storage = multer.diskStorage({
    filename: (req, file, cb) => {
      const suffix = crypto.randomBytes(5).toString("hex");
      cb(null, `${suffix}_${file.originalname}`);
    },
  });
  // Filter
  const fileFilter = (
    req: Request,
    file: Express.Multer.File,
    cb: Function,
  ) => {
    const [fileMimeType, fileExtension] = file.mimetype.split("/");
    if (!fileMimeType || !fileExtension)
      throw new BadRequestException("fileMimeType,fileExtension Not Exist");

    const normalizedExtension = fileExtension.toLowerCase();
    const filemime = fileMimeType as keyof typeof allowedExtensions;
    const allowedFileExtensions = allowedExtensions[filemime];

    if (allowedFileExtensions?.includes(normalizedExtension)) {
      cb(null, true);
    } else {
      cb(
        new BadRequestException(
          "The uploaded file type or extension is not supported.",
          {
            data: {
              field: file.fieldname,
              Extension: fileExtension,
              allowedExtensions,
            },
          },
        ),
        false,
      );
    }
  };

  return multer({ fileFilter, storage });
};
