import express from "express";
import { createUser, getUser, getAllUser, update, deleteUser, loginUser } from "../controller/user.controller.js";

const routes = express.Router();

routes.post("/createUser", createUser);
routes.post("/getUser", getUser);
routes.post("/getAllUser", getAllUser);
routes.post("/update", update);
routes.post("/deleteUser", deleteUser);
routes.post("/loginUser", loginUser)

export default routes;
