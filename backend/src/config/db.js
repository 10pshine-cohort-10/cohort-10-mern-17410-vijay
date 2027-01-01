const mongoose = require("mongoose");
const logger = require("./logger");

async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from environment variables");
  }

  try {
    await mongoose.connect(uri);

    logger.info({ dbName: mongoose.connection.name }, "Connected to MongoDB");
  } catch (error) {
    logger.error(
      {
        errorName: error.name,
        errorCode: error.code || "UNKNOWN",
      },
      "Failed to connect to MongoDB",
    );

    throw error;
  }
}

module.exports = connectDB;
