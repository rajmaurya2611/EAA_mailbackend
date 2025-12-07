import { buildWelcomeEmail } from "./welcome.template.js";

export const templates = {
  WELCOME: buildWelcomeEmail
} as const;
