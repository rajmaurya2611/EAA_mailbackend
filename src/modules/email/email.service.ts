import { gmailTransport } from "./providers/gmail.transport.js";
import { env } from "../../config/env.js";
import { AppError } from "../../common/errors/AppError.js";
import { templates } from "./templates/index.js";
import type { EmailTemplateId } from "./email.types.js";

export async function sendTemplatedEmail(
  to: string,
  templateId: EmailTemplateId,
  payload?: Record<string, unknown>
) {
  const builder = templates[templateId];

  if (!builder) {
    throw new AppError("Unsupported template", 400, "TEMPLATE_NOT_SUPPORTED", {
      templateId
    });
  }

  // Template-level casting (safe internal boundary)
  const { subject, text, html } = builder(payload as any);

  try {
    const info = await gmailTransport.sendMail({
      from: `"${env.EMAIL_FROM_NAME}" <${env.GMAIL_USER}>`,
      to,
      subject,
      text,
      html
    });

    return {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected
    };
  } catch (err: any) {
    throw new AppError("Email send failed", 502, "EMAIL_SEND_FAILED", {
      provider: "gmail",
      reason: err?.message
    });
  }
}
