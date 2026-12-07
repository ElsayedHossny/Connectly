import { Router } from "express";
import type { NextFunction, Request, Response } from "express";
import userServices from "./user.service";
import { multerUpload } from "../../Middleware/multer.middleware";
import { BadRequestException } from "../../common/Utils/Error/exception.error";
import { multerValidation } from "../../Middleware/multerValidation.middleware";
import { authentication } from "../../Middleware/authentication.middleware";
import { IAuth } from "../../common/Types/interface.type";

const userRouter = Router({ strict: true, caseSensitive: true });

userRouter.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: "user" });
});
/////////////////////////////// FILES ////////////////////////////////////
// upload One File
userRouter.post(
  "/uploadfile",
  multerUpload().single("file"),
  multerValidation,
  //file i request from postman by name = file
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) throw new BadRequestException("mistake in multer File");
    const FileUpload = await userServices.uploadFileService(req.file);
    res.status(200).json({ message: "Uploading Successfully", FileUpload });
  },
);
// upload More Files
userRouter.post(
  "/upload-more-files",
  multerUpload().array("files"),
  multerValidation,
  //file i request from postman by name = file
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.files) throw new BadRequestException("mistake in multer File");

    if (!Array.isArray(req.files)) {
      throw new BadRequestException("Files must be an array");
    }

    const FileUpload = await userServices.uploadMoreFilesService(req.files);
    res.status(200).json({ message: "Uploading Successfully", FileUpload });
  },
);

// =========================================================================================
userRouter.get(
  "/geturlfile",
  async (req: Request, res: Response, next: NextFunction) => {
    const { key } = req.body;
    const File = await userServices.getExiredUrl(key);
    res.status(200).json({ message: "Get Url Successfully", FileInfo: File });
  },
);

// =========================================================================================
userRouter.delete(
  "/deletefile",
  async (req: Request, res: Response, next: NextFunction) => {
    const { key } = req.body;
    const File = await userServices.deleteFile(key);
    res
      .status(200)
      .json({ message: "Delete File Successfully", FileInfo: File });
  },
);
userRouter.delete(
  "/delete-more-files",
  async (req: Request, res: Response, next: NextFunction) => {
    const { key } = req.body;
    // console.log(key);

    const File = await userServices.deleteMoreFilesUploaded(key);
    res
      .status(200)
      .json({ message: "Delete Files Successfully", FileInfo: File });
  },
);

// =========================== Profile Picture ====================================

// upload (Add - update - change) user Picture
userRouter.post(
  "/upload-profile-picture",
  authentication,
  multerUpload().single("file"),
  multerValidation,
  //file i request from postman by name = file
  async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as IAuth).authUser;
    if (!req.file) throw new BadRequestException("mistake in multer File");
    const FileUpload = await userServices.uploadProfilePicture(
      req.file,
      user.email,
    );
    res.status(200).json({ message: "Uploading Successfully", FileUpload });
  },
);
// get user Picture
userRouter.get(
  "/get-profile-picture",
  authentication,
  async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as IAuth).authUser;
    const File = await userServices.getExiredUrl(user.profilePicture);
    res.status(200).json({ message: "Get Url Successfully", FileInfo: File });
  },
);
// delete user Picture
userRouter.delete(
  "/delete-profile-picture",
  authentication,
  async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as IAuth).authUser;
    await userServices.deleteProfilePicture(user.profilePicture, user.email);
    res.status(200).json({ message: "Delete File Successfully" });
  },
);

/////////////////////////////////////////////////////////////////////////////////////

userRouter.post(
  "/save-token",
  async (req: Request, res: Response, next: NextFunction) => {
    const { fcmToken } = req.body;
    console.log("fcmToken::", fcmToken);
    res.status(200).json({ message: "Delete File Successfully" });
  },
);

userRouter.post(
  "/send-notification",
  async (req: Request, res: Response, next: NextFunction) => {
    const { token, title, body } = req.body;
    // console.log({ token, title, body });
    const result = await userServices.sendOneNotification(token, title, body);
    res.status(200).json({ message: "Delete File Successfully" });
  },
);

/////////////////////////////////////////////////////////////////////////////////////
export default userRouter;
