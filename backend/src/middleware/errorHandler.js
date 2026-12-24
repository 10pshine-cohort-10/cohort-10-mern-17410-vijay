const logger = require("../config/logger");

// Handles requests to routes that don't exist
function notFoundHandler(req, res, next) {
  const error = new Error("Route not found");

  error.statusCode = 404;

  next(error);
}

// Handles application errors centrally
function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const requestedStatus = err.statusCode || err.status;

  const statusCode =
    Number.isInteger(requestedStatus) &&
    requestedStatus >= 400 &&
    requestedStatus < 600
      ? requestedStatus
      : 500;

  const isMalformedJson = err.type === "entity.parse.failed";

  const logDetails = {
    errorName: typeof err.name === "string" ? err.name : "Error",
    errorType: typeof err.type === "string" ? err.type : "application_error",
    method: req.method,
    statusCode,
  };

  if (statusCode >= 500) {
    logger.error(logDetails, "Request failed");
  } else {
    logger.warn(logDetails, "Client request rejected");
  }

  const message =
    statusCode >= 500
      ? "Internal Server Error"
      : isMalformedJson
        ? "Invalid JSON request body"
        : err.message || "Request could not be processed";

  res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
