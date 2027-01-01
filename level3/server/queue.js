import { Queue } from "bullmq";
// import { redis } from "../index.js";
import Redis from "ioredis"
import { MaxRetriesPerRequestError } from "ioredis";

const connection = new Redis (process.env.REDIS_URL,{
    maxRetriesPerRequest: null
});

const emailQueue = new Queue("emailQueue", {connection})

export default emailQueue;