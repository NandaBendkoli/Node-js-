import express from "express";
import { upload } from "./Controller/upload.controller.js";

const app = express();

app.post("/app/uplaod", upload.single('file'), (req, res) => {
    res.json({
        message: "Fil uploaded successfully",
        file: req.file
    })
});

app.listen(8000, () => {
    console.log(`App is Listening on port 8000 http://localhost:8000/`)
});