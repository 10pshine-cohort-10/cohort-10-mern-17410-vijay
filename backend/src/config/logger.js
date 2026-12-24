const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info",

  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "req.body.password",
      "req.body.token",
      "password",
      "accessToken",
      "refreshToken",
    ],
    censor: "[REDACTED]",
  },
});

module.exports = logger;
