// ? Producer push the message into the queue

import { Queue } from "bullmq";
import redisConnection from "./redis.connection.js";

//! set the queue name first
const notificationQueue = new Queue("email-queue", { connection: redisConnection });

const deadLetterQueue = new Queue("email-dlq", { connection: redisConnection });

//? making producer
const addToQueue = async () => {
    const job = await notificationQueue.add('email', {
        email: 'nandabendkoli12@gmail.com',
        subject: "Invitation for Engagement",
        body: "Hey Buddy Please come on Sept 23 2029"

    }, {
        attempts: 3,
    });
    console.log(job);
}

addToQueue();
export {
    notificationQueue,
    deadLetterQueue
}
