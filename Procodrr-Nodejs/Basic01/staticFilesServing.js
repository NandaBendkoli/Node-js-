import express from "express";


const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Hello");
})

app.listen(8000, () => {
    console.log("App is listning on 8000 port!");
})