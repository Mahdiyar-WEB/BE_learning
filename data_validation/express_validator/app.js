const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const { loginValidator } = require("./validators/auth.validator");
const { validationResult } = require("express-validator");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.post("/login", loginValidator(), (req, res, next) => {
  try {
    const validationError = validationResult(req).array();

    if (validationError.length > 0) {
      const errorMessages = validationError.map((error) => error.msg);
      let errorObject = { status: 404, message: errorMessages.join(" ") };
      throw errorObject;
    }

    res.send(validationError);
  } catch (error) {
    next(error);
  }
});

app.use(notFound);
app.use(globalError);

app.listen(3000, () => {
  console.log("app lunched on port 300 , express-validator");
});
