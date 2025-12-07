import { buildApp } from "./app.js";
import { env } from "./config/env.js";
import { verifyGmailTransport } from "./modules/email/providers/gmail.transport.js";

const app = buildApp();

async function start() {
  await verifyGmailTransport();

  app.listen(env.PORT, () => {
    console.log(`✅ Server running on http://localhost:${env.PORT}`);
  });
}

start().catch((e) => {
  console.error("Boot failure:", e);
  process.exit(1);
});
