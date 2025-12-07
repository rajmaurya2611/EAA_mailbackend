import type { Express } from "express";
import { routes } from "../routes/index.js";

export function registerModules(app: Express) {
  app.use("/api", routes);
}
