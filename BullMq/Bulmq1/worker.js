import { Worker } from "bullmq"
import sendEmail from "./sendEmail.js";
import redisConnection from "./redis.connection.js";
import { deadLetterQueue } from "./producer.js";

const worker = new Worker('email-queue', async (job) => {
    console.log("I got the message");
    console.log(`${job.id}`);
    console.log(`Email sending to ${job.data.email}`);

    await sendEmail({
        to: job.data.email,
        subject: job.data.subject,
        body: job.data.body,
    }),
        console.log("Job Complted.................");

},
    {
        connection: redisConnection,
    }
);

worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
});

worker.on("failed", async (job, error) => {

    console.log(`❌ Job ${job?.id} failed`);

    if (job) {
        await deadLetterQueue.add("failed-email", {
            originalJobId: job.id,
            data: job.data,
            error: error.message,
        });
    }
});

export default worker;