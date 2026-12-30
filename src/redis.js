require("dotenv/config");

// One place for the Redis connection so the queue and the worker always match.
// 6123 is the host port that docker-compose.yml maps to Redis.
module.exports = {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: Number(process.env.REDIS_PORT) || 6123
};
