import express from "express";
import routes from './routes/index.js';
import connectToDb from "./config/db.js";


const app = express();

app.use(express.json());

// db
connectToDb();
// routes
app.use("/task-management-app/v1", routes)

export default app;