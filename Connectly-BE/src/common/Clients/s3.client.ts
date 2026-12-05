import {
  PutObjectCommand,
  S3Client as AwsS3Client,
  GetObjectCommand,
  DeleteObjectCommand,
  DeleteObjectsCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { envConfig } from "../../Config/env.config";
import fs from "node:fs";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export abstract class S3Client {
  private bucketName: string = envConfig.s3bucket.bucketName;
  private s3Client = new AwsS3Client({
    credentials: {
      accessKeyId: envConfig.s3bucket.accessKeyId,
      secretAccessKey: envConfig.s3bucket.secretAccessKey,
    },
    region: envConfig.s3bucket.bucketRegion,
  });
  protected async putObjectClient(key: string, file: Express.Multer.File) {
    // upload : key( (folderName/fileName) as a path) - BucketName - Body - ContentType
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      Body: fs.createReadStream(file.path),
      ContentType: file.mimetype,
    });
    return this.s3Client.send(command);
  }

  protected async checkIsObjectExist(key: string) {
    // 1. Check if object exists
    const headCommand = new HeadObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    return await this.s3Client.send(headCommand);
  }

  protected async getSignedUrlClient(key: string) {
    // doesnnot make checking so must use checkIsObjectExist after Get
    const command = new GetObjectCommand({ Bucket: this.bucketName, Key: key });
    const url = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
    // console.log(url);
    return { url, key };
  }

  protected async deleteObjectClient(key: string) {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
    return await this.s3Client.send(command);
  }

  protected async deleteObjectsClient(keys: string[]) {
    /**
     * key: string[key, key]
     * in Object I need [{key},{key}]
     * Objects: keys.map((key) => ({ Key: key })),
    });
     */
    const command = new DeleteObjectsCommand({
      Bucket: this.bucketName,
      Delete: {
        Objects: keys.map((key) => ({ Key: key })),
        Quiet: false,
      },
    });
    return await this.s3Client.send(command);
  }
}
