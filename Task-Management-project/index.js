import app from "./src/app.js";
import dotenv from "dotenv";
import chalk from "chalk";

dotenv.config();

const PORT = process.env.PORT || 9090;

app.get("/", (req, res) => {
    res.send("Welcome")

})

app.listen(PORT, () => {
    console.log(chalk.bgMagenta(`Server is running on port ${PORT} http://localhost:${PORT}`))

})
