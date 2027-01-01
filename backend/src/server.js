require("dotenv").config();

const mongoose = require("mongoose");

const app = require("./app");
const logger = require("./config/logger");
const connectDB = require("./config/db");

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await connectDB();
  } catch (error) {
    logger.error(
      {
        errorName: error.name,
        errorCode: error.code || "UNKNOWN",
      },
      "Failed to start Notes API server",
    );

    process.exitCode = 1;
    return;
  }

  const server = app.listen(PORT, () => {
    logger.info({ port: PORT }, "Notes API server listening");
  });

  server.on("error", (error) => {
    logger.error(
      {
        code: error.code || "UNKNOWN",
        port: PORT,
      },
      "Failed to start Notes API server",
    );

    process.exitCode = 1;

    mongoose.disconnect().catch((disconnectError) => {
      logger.error(
        {
          errorName: disconnectError.name,
          errorCode: disconnectError.code || "UNKNOWN",
        },
        "Failed to disconnect MongoDB after server error",
      );
    });
  });
}

startServer();
