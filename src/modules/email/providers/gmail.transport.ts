import nodemailer from "nodemailer";
import { env } from "../../../config/env.js";
import { AppError } from "../../../common/errors/AppError.js";

export const gmailTransport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.GMAIL_USER,
    pass: env.GMAIL_APP_PASSWORD
  }
});

export async function verifyGmailTransport() {
  // Fail fast in non-prod for faster debugging
  if (env.NODE_ENV !== "production") {
    try {
      await gmailTransport.verify();
    } catch (err: any) {
      throw new AppError(
        "Gmail transport verification failed",
        500,
        "GMAIL_TRANSPORT_INVALID",
        { reason: err?.message }
      );
    }
  }
}
