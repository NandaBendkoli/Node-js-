import "dotenv/config";
import express from "express";
import "./src/queue/worker.js";
import routes from "./src/routes/email.routes.js";

const app = express();

const port = process.env.PORT || 8000;

app.use(express.json());

app.use("/app/api", routes);

app.listen(port, () => {
    console.log(`✅ App is Running http://localhost:${port}`);
});