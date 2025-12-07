import type { Express } from "express";
import express from "express";
import cors from "cors";
import helmet from "helmet";

export function registerMiddleware(app: Express) {
  app.use(express.json({ limit: "1mb" }));
  app.use(cors({ origin: true, credentials: true }));
  app.use(helmet());
}
