export type EmailTemplateId = "WELCOME";

export type SendEmailInput = {
  to: string;
  templateId: EmailTemplateId;
  payload?: Record<string, unknown>;
};
