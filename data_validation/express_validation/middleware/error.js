const { ValidationError } = require("express-validation");

const notFound = (req, res, next) => {
  res.status(404).json({
    reason: "Route not found",
    error: {
      error: res.statusCode,
      message: "route is not developed",
    },
  });
};

const globalError = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      message: err.message,
      details: err.details,
    });
  }
  res.status(err.status || 500).json({
    reason: "Internal server error",
    error: {
      error: res.statusCode,
      message: err.message,
    },
  });
};

module.exports = {
  notFound,
  globalError,
};
