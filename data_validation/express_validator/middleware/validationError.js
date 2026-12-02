const { validationResult } = require("express-validator");

const validationError = (req, res, next) => {
  const validationError = validationResult(req).array();

  if (validationError.length > 0) {
    const errorReasons = validationError.map((error) => {
      return { [error.path]: error.msg };
    });
    let errorObject = { status: 404, message: errorReasons };
    res.status(404).send(errorObject);
  }
  next();
};

module.exports = validationError;
