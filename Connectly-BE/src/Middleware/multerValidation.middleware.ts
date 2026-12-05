import fs from "node:fs";
import { NextFunction, Request, Response } from "express";
import { BadRequestException } from "../common/Utils/Error/exception.error";
import { fileTypeFromFile } from "file-type";
import { normalizedExt } from "../common/Types/enum.type.js";

type TFileChecking = Awaited<ReturnType<typeof FileChecking>>;
interface IValidatedFile extends Express.Multer.File {
  validate?: TFileChecking;
}

// Magic_Number

export const multerValidation = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const files = normalizeFilesOutput(req);
  if (!files) throw new BadRequestException("No files After normalization");
  for (const field in files) {
    await Promise.all(
      files[field]!.map(async (file: IValidatedFile) => {
        const resFile = await FileChecking(file);
        file.validate = resFile;
      }),
    );
  }
  // req.zazaza = arr;
  next();
};

const normalizeFilesOutput = (
  req: Request,
): Record<string, Express.Multer.File[]> => {
  //Record<string, Express.Multer.File[]> meaning: object[key:string , val: Express.Multer.File[]] of array of file
  let files: Express.Multer.File[] | Record<string, Express.Multer.File[]> =
    (req.files as Express.Multer.File[]) ?? [req.file!];

  if (!files) {
    throw new BadRequestException("No file was uploaded.");
  }

  if (Array.isArray(files)) {
    const firstFile = files[0];

    if (!firstFile || !files) {
      throw new BadRequestException("No file was uploaded.");
    }

    const NameOfField = firstFile.fieldname;

    const FileObject: Record<string, Express.Multer.File[]> = {
      [NameOfField]: files,
    };
    files = FileObject;
  }

  return files;
};

const FileChecking = async (file: Express.Multer.File) => {
  if (!file) throw new BadRequestException("mistake in multer File");

  const fileType = await fileTypeFromFile(file.path);

  if (!fileType) {
    throw new BadRequestException("Cannot detect file type.");
  }
  const { ext: originExt, mime: originMime } = fileType;

  /// updated...........................
  const storedExt: string = file.originalname.split(".").pop()!.toLowerCase();

  const storedMime: string = file.mimetype;
  // normalizedExt because jpeg the origin EXT is jpg only
  const storedExtTS = storedExt as keyof typeof normalizedExt;
  const normalizedStoredExt: string = normalizedExt[storedExtTS] ?? storedExt;

  if (storedMime !== originMime || normalizedStoredExt !== originExt) {
    fs.unlinkSync(file.path);

    throw new BadRequestException("Invalid file type.", {
      data: {
        field: file.fieldname,
        code: "FILE_TYPE_MISMATCH",
        message:
          "The file extension or MIME type does not match the actual file content.",
        details: {
          received: {
            extension: storedExt,
            mimeType: storedMime,
          },
          detected: {
            extension: originExt,
            mimeType: originMime,
          },
        },
        suggestion:
          "Please upload a valid file with a matching extension and content type.",
      },
    });
  }
  // let ovv = { normalizedStoredExt, storedMime };
  // console.log(ovv);
  return { StoredExt: normalizedStoredExt, storedMime };
  // arr.push(ovv);
};
