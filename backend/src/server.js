require("dotenv").config();

const app = require("./app");
const logger = require("./config/logger");

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  logger.info(`Notes API server listening on port ${PORT}`);
});
