import { Queue } from 'bullmq';

import redisConnection from '../../Bulmq1/redis.connection.js';

const emailQueue = new Queue("emails-queue", { connection: redisConnection })

export default emailQueue;