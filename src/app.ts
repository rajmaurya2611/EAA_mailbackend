import express from "express";
import { registerMiddleware } from "./bootstrap/registerMiddleware.js";
import { registerModules } from "./bootstrap/registerModules.js";
import { notFound } from "./common/middleware/notFound.js";
import { errorHandler } from "./common/middleware/errorHandler.js";

export function buildApp() {
  const app = express();

  registerMiddleware(app);
  registerModules(app);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
