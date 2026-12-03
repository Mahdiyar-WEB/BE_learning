const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const validate = require("./middleware/validate");
const {
  loginValidator,
  signupValidator,
} = require("./validators/auth.validator");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.post("/login", validate(loginValidator), (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {}
});

app.post("/signup", validate(signupValidator), (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {}
});

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - zod validation"),
);
