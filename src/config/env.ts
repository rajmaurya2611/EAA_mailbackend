import { z } from "zod";
import "dotenv/config";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),

  // Email
  GMAIL_USER: z.string().email(),
  GMAIL_APP_PASSWORD: z.string().min(8),
  EMAIL_FROM_NAME: z.string().min(1).default("No-Reply")
});

export const env = EnvSchema.parse(process.env);
