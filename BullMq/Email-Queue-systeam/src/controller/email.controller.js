import { addEmailJob } from "../queue/producer.js";

export const sendEmails = async (req, res) => {

    try {
        const { to, subject, text } = req.body

        const job = await addEmailJob({
            to,
            subject,
            text
        })

        if (job) {
            res.status(202).json({
                success: true,
                message: "Email Sent successfully",
                jobId: job.id,
            });
        }

    } catch (error) {
        console.log(error);
        res.status(400).json({
            success: false,
            message: "Error in sendEmails api"

        })
    }

}