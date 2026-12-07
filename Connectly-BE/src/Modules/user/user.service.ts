import fileServices from "../../common/Services/file.service";
import { UnauthorizedException } from "../../common/Utils/Error/exception.error";
import { userRepository } from "../../DB/repositories/user.repository";

import notificationService from "../../common/Services/notifications.service";

class UserServices {
  private s3UploadingService = new fileServices();
  private userRepo = new userRepository();

  // =========================================================================================
  async uploadFileService(file: Express.Multer.File) {
    return await this.s3UploadingService.uploadFile("S3_UPLOADS", file);
  }
  async uploadMoreFilesService(files: Express.Multer.File[]) {
    // result ={url,key}
    return await this.s3UploadingService.uploadMoreFiles(
      "S3_UPLOADS_MORE_FILE",
      files,
    );
  }

  // =========================================================================================
  async getExiredUrl(key: string) {
    return await this.s3UploadingService.getFileUrlByKey(key);
  }

  // =========================================================================================
  async deleteFile(key: string) {
    return await this.s3UploadingService.deleteOneFile(key);
  }
  async deleteMoreFilesUploaded(key: string[]) {
    return await this.s3UploadingService.deleteMoreFiles(key);
  }

  // =========================== Profile Picture ====================================
  async uploadProfilePicture(file: Express.Multer.File, email: string) {
    // result ={url,key}
    const result = await this.s3UploadingService.uploadFile(
      "PROFILE_PICTURE",
      file,
    );

    const isExist = await this.userRepo.findOneDocument({ filters: { email } });
    if (!isExist) throw new UnauthorizedException("Email Not Exist.");

    await this.userRepo.findOneAndUpdateDocument({
      filter: { email },
      update: { profilePicture: result.key },
    });
    return result;
  }
  async getProfilePicture(key: string) {
    return await this.s3UploadingService.getFileUrlByKey(key);
  }

  async deleteProfilePicture(key: string, email: string) {
    await this.s3UploadingService.deleteOneFile(key);
    await this.userRepo.findOneAndUpdateDocument({
      filter: { email },
      update: { profilePicture: "" },
    });
  }

  ///////////////////////////////////////////////////////////////////////////////////////////

  async sendOneNotification(token: string, title: string, body: string) {
    return await notificationService.sendNotification({
      token,
      notification: { title, body },
    });
  }
}
export default new UserServices();
