import { z } from "zod";

export const SendEmailBodySchema = z.object({
  to: z.string().email(),
  templateId: z.enum(["WELCOME"]),
  payload: z.record(z.string(), z.unknown()).optional()
});

export type SendEmailBody = z.infer<typeof SendEmailBodySchema>;
