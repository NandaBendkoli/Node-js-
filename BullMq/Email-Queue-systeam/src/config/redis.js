import env from "dotenv";
import Redis from "ioredis";
env.config();

const redisConnection = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    maxRetriesPerRequest:null
});

redisConnection.on("connect", () => {
    console.log(" ✅ Redis Connected Sucessfully");
})

redisConnection.on("error", () => {
    console.log("❌ Error in Redis Connection")
})
export default redisConnection;