import { Router } from "express";
import { sendEmails } from "../controller/email.controller.js";

const routes = Router();

routes.post("/sendEmail", sendEmails);

export default routes;