
// ================================================================
// 📋 نظام الطوابير (Queue) - سَما الكبرى
// ================================================================

const { Worker, Queue } = require('bullmq');
const redis = require('ioredis');
const connection = new redis({ host: 'localhost', port: 6379, maxRetriesPerRequest: null });

const queue = new Queue('sama-queue', { connection });

new Worker('sama-queue', async (job) => {
  console.log(`⚡ معالجة: ${job.name} (ID: ${job.id})`);
  await new Promise(resolve => setTimeout(resolve, 100));
  return { processed: true };
}, { connection });

console.log('✅ نظام الطوابير يعمل...');
