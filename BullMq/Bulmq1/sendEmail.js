
const sendEmail = async ({ to, subject, body }) => {
    console.log("Sending an email........");
    return new Promise((res, rej) => {
        setTimeout(() => {
            console.log("Email sent SuccessFully");
            res();
        }, 5000);
    })
}

export default sendEmail;