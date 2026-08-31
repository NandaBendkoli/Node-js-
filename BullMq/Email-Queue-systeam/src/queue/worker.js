import { Worker } from "bullmq";

import redisConnection from "../config/redis.js";
import sendEmail from "../services.js/sendEmai.js";

const emailWorker = new Worker(
    "email-queue",

    async (job) => {
        console.log("📦 Job is processing:", job.id);
        console.log("📋 Job data:", job.data);

        // Send email through SMTP
        const info = await sendEmail(job.data);

        console.log("📧 Email sent successfully:", info.messageId);

        return {
            messageId: info.messageId,
        };
    },

    {
        connection: redisConnection,
    }
);

// Worker is ready
emailWorker.on("ready", () => {
    console.log("✅ Email Worker is Ready");
});

// Job completed
emailWorker.on("completed", (job) => {
    console.log(`✅ Job ${job.id} completed successfully`);
});

// Job failed
emailWorker.on("failed", (job, error) => {
    console.error(`❌ Job ${job?.id} failed`);
    console.error("Error:", error.message);
});

// Worker error
emailWorker.on("error", (error) => {
    console.error("❌ Worker Error:", error);
});

export default emailWorker;