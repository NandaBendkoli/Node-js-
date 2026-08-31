import { Worker } from "bullmq";
import { redisConnection } from "./redis-connection.js";

const emailWorker = new Worker(
    "emails-queue",
    async (job) => {
        console.log("Our job is processing", job.id, job.name, job.data);
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log("Job is complted", job.id, job.name, job.data)
                resolve();
            }, 1000)
        })
    },
    { connection: redisConnection }

);

emailWorker.on("completed", (job) => {
    console.log("Job is completed", job.id, job.name, job.data)
})

emailWorker.on("failed", (job) => {
    console.log("job is failed", job.id, job.name, job.data)
})