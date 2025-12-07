export type WelcomePayload = {
  name?: string;
  context?: string;
};

function escapeHtml(str: string) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function buildWelcomeEmail(payload: WelcomePayload) {
  const name = (payload.name ?? "there").toString().trim();
  const context = (payload.context ?? "Thanks for connecting with us.").toString().trim();

  const subject = "Welcome";

  const text = `Hi ${name},

${context}

Regards,
Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5;">
      <h2>Hi ${escapeHtml(name)},</h2>
      <p>${escapeHtml(context)}</p>
      <br/>
      <p>Regards,<br/>Team</p>
    </div>
  `;

  return { subject, text, html };
}
