import chalk from "chalk";
import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const connectToDb = async () => {
    const url = process.env.MONGODB_URL;

    try {
        const connection = await mongoose.connect(url);
        console.log(chalk.bgGreen("Connection Successful!"));
    }
    catch (error) {
        console.log(error);
        console.log(chalk.bgRed("Error in connection"));
    }
}

export default connectToDb;