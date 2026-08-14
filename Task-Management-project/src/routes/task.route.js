import express from "express";
import { createTask, getTask, getAllTask, update, deleteTask } from "../controller/task.controller.js";
import { authMiddleware, userAuthorize } from "../middlware/AuthMiddleware.js";
const routes = express.Router();

routes.post("/createTask", authMiddleware, userAuthorize("Admin"), createTask);
routes.post("/getTask", getTask);
routes.post("/getAllTask", getAllTask);
routes.post("/update", update);
routes.post("/deleteTask", deleteTask);

export default routes;