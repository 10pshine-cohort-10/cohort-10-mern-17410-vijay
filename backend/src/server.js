require("dotenv").config();

const app = require("./app");
const logger = require("./config/logger");

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, (error) => {
  if (error) {
    logger.error(
      {
        code: error.code || "UNKNOWN",
        port: PORT,
      },
      "Failed to start Notes API server",
    );

    process.exitCode = 1;
    return;
  }

  logger.info({ port: PORT }, "Notes API server listening");
});
