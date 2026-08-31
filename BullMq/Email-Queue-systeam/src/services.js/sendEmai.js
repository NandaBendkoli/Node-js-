import nodemailer from "nodemailer";
import env from "dotenv";
env.config();

const transportar = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
})

const sendEmail = async ({ to, subject, text }) => {
    const mailOption = {
        from: process.env.SMTP_USER,
        to,
        subject,
        text
    }

    const info = await transportar.sendMail(mailOption);
    console.log("Email sent Successfully", info.messageId);
    return info;
}

export default sendEmail;