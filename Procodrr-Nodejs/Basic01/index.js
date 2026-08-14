import express from "express";
import upload from "./src/Multer";

const app = express();

app.get("/", (req, res) => {
    res.setHeader("content-type", "text/html; charset = utf8")
    res.end("hELOO");
})

app.get("/upload", upload.single("file"), (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "File Uploaded Successfully!"
        })
    } catch (error) {
        console.log(error);
        throw new Error("eRROR oCCURED");
    }

})

app.listen(8000, () => {
    console.log("App ius running on 8000 port");
});



//! ____________________________________________________________________________________________________

//* diff b/w end and send is
//! res.send is equivalenet to res.end and res.setHeader("content-type","text/html", chatSet=utf8)
//? res.send()
// !Sends the response and automatically ends it.
//! Can send strings, JSON, objects, HTML, buffers, etc.

// res.end()
//? Comes from Node.js native HTTP module.
//? Simply ends the response.
//? Doesn't automatically convert objects to JSON.


//* ____________________________________________________________________________________________________

// console.log(express); //! this is an function and has multile methods and functionalities
//! mehtods get post delete pathc post use methods this have 