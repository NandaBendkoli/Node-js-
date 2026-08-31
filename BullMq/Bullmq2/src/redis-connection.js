import Redis from "ioredis";

export const redisConnection = new Redis({
    host: "localhost",
    port: 6379
});

redisConnection.on("connect", () => {
    console.log("Redis Connected")
});