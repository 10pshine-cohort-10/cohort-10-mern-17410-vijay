const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");

const logger = require("./config/logger");

const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

// Create the Express application
const app = express();

// Register middleware
app.use(
  pinoHttp({
    logger,
    wrapSerializers: false,

    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
        };
      },

      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());

// Health-check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Notes API is running",
    timestamp: new Date().toISOString(),
  });
});

// Register error-handling middleware last
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
