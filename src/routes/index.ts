import { Router } from "express";
import { healthRouter } from "../modules/health/health.routes.js";
import { emailRouter } from "../modules/email/email.routes.js";

export const routes = Router();
routes.use("/health", healthRouter);
routes.use("/email", emailRouter);
