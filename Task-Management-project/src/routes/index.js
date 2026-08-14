import express from "express";
import taskRouter from "./task.route.js"
import userRouter from "./user.route.js"

const routes = express.Router();

routes.use("/task", taskRouter);
routes.use("/user",userRouter);
export default routes;