import express from "express";
import worker from "./worker.js";
import {notificationQueue} from "./producer.js";

const app = express();
 
app.listen(8000, () => {
    console.log(`App is Listening on port 8000`)
});