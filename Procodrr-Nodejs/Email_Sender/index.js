import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "bendkolinanda12@gmail.com",
        pass: "fhtw ehwj arqz pqmh"
    }
});

const mailOption = {
    form: "bendkolinanda12@gmail.com",
    to: "nandabendkoli12@gmail.com",
    subject: "This is Testing Email",
    text: "Hello form Nanda"
}

const sendEmail = async () => {
    try {
        const res = await transport.sendMail(mailOption, () => {
            console.log("send successfully")
        })

    } catch (error) {
        console.log(error)
    }

}

sendEmail();