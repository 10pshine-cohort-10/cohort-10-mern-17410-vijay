const logger = require("../config/logger");

// Handles requests to routes that don't exist
function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);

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

  const logDetails = {
    err,
    method: req.method,
    url: req.originalUrl,
    statusCode,
  };

  if (statusCode >= 500) {
    logger.error(logDetails, "Request failed");
  } else {
    logger.warn(logDetails, "Client request rejected");
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode < 500 && err.message ? err.message : "Internal Server Error",
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
