import type { Request, Response } from "express";
import { asyncHandler } from "../../common/utils/asyncHandler.js";
import { SendEmailBodySchema } from "./email.schemas.js";
import { sendTemplatedEmail } from "./email.service.js";

export const sendEmail = asyncHandler(async (req: Request, res: Response) => {
  const body = SendEmailBodySchema.parse(req.body);

  const result = await sendTemplatedEmail(
    body.to,
    body.templateId,
    body.payload
  );

  res.status(200).json({
    success: true,
    message: "Email sent",
    data: result
  });
});
