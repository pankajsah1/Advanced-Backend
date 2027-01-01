import { Queue, Worker } from "bullmq";
// import { redis } from "../index.js";
import Redis from "ioredis"
import { MaxRetriesPerRequestError } from "ioredis";
import sendEmali from "./lib/sendEmail.js";

const connection = new Redis ("redis://localhost:6379",{
    maxRetriesPerRequest: null
});

const worker = new Worker("emailQueue", async(job)=>{
    console.log("job started!");
    const email = job.data.email;
    await sendEmali(email);
    console.log("job completed!")
},{connection})

// export default worker;