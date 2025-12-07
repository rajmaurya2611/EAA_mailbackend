import { Router } from "express";
import { sendEmail } from "./email.controller.js";

export const emailRouter = Router();

emailRouter.post("/send", sendEmail);
