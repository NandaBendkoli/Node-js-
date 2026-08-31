import express from "express";
import emailQueue from "./src/queue.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Welocme"
    })
})

app.post("/api/email", async (req, res) => {
    const job = emailQueue.add("welcome-email",
        {
            // job data
            to: req.body.to,
            name: req.body.name,
        },
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 1000
            }

        }

    );

    return res.status(200).json({
        success: true,
        message: "job added into queue",
        jobid: job.id
    })
})

app.listen(8000, () => {
    console.log("Server is listening on port 8000")
})