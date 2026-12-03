const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const { validate } = require("express-validation");
const {
  loginValidator,
  signupValidator,
} = require("./validators/auth.validator");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.post(
  "/login",
  validate(loginValidator, { keyByField: true }),
  (req, res, next) => {
    try {
      res.send(req.body);
    } catch (error) {
      next(error);
    }
  },
);

app.post(
  "/signup",
  validate(signupValidator, { keyByField: true }),
  (req, res, next) => {
    try {
      res.send(req.body);
    } catch (error) {
      next(error);
    }
  },
);

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express-validation"),
);
