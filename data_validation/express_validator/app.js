const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const {
  loginValidator,
  signupValidator,
} = require("./validators/auth.validator");
const validationError = require("./middleware/validationError");
const { blogIdValidator, queryValidator } = require("./validators/blog.validator");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.post("/login", loginValidator(), validationError, (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {
    next(error);
  }
});

app.post("/signup", signupValidator(), validationError, (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {
    next(error);
  }
});

app.get(
  "/blogs{/:id}",
  blogIdValidator(),
  queryValidator(),
  validationError,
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

app.listen(3000, () => {
  console.log("app lunched on port 300 , express-validator");
});
