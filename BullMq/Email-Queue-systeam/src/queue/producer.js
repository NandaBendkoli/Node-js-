import { emailQueue } from "./email.queue.js"

// callback functioon 
//! Producer's job is only: Take email data and put it into the queue."
export const addEmailJob = async (emailData) => {
    const job = await emailQueue.add("send-email", emailData);
    console.log(`Email job added into queue by producer ${job.id}`)
    return job;
}