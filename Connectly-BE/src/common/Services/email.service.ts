import { envConfig } from "../../Config/env.config.js";
import EventEmitter from "node:events";
import { transporter } from "../Clients/email.client.js";
import { SendMailOptions } from "nodemailer";
import axios from "axios";

class EmailService {
  sendEmail = async ({
    to = "",
    subject = "",
    html = "",
    attachments = [],
  }: SendMailOptions) => {
    try {
      const info = await transporter.sendMail({
        from: `"No Reply" <${envConfig.email.senderEmailOtp}>`,
        to,
        subject,
        html,
        attachments,
      });

      console.log("Message sent: %s", info.messageId);

      return info;
    } catch (err: unknown) {
      console.error(
        "Error while sending mail:",
        err instanceof Error ? err.message : err,
      );

      return false;
    }
  };
  validateEmail = async (email: string) => {
    const { data } = await axios.get(
      "https://emailreputation.abstractapi.com/v1",
      {
        params: {
          api_key: envConfig.email.abstractApiKey,
          email,
        },
      },
    );

    return data;
  };
}

export const emailService = new EmailService();

export const emitter = new EventEmitter();
emitter.on("sendingOTP-Event", async (email, OTP) => {
  await emailService.sendEmail({
    to: email,
    attachments: [],
    subject: "OTP Verification",
    html: `<h1>Welcome to My App</h1>
        <p>
            Your verification code is:
        </p>
        <h2>${OTP}</h2>
        <p>
            This code will expire in 5 minutes.
        </p>`,
  });
});
