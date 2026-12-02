const { body } = require("express-validator");

const loginValidator = () => [
  body("email").isEmail().withMessage("Please enter valid email"),
  body("password")
    .isLength({ min: 5, max: 20 })
    .withMessage("Password length must between 5 to 20 characters"),
];

const signupValidator = () => [
  body("fullName")
    .isLength({ min: 5, max: 30 })
    .withMessage("Full name characters should between 2 and 15"),
  body("age")
    .isNumeric()
    .withMessage("Age must be a number")
    .isInt({ min: 18, max: 80 })
    .withMessage("Age must be between 18 and 80"),
  body("phone")
    .isMobilePhone(["fa-IR", "en-US"])
    .withMessage("Please enter valid number"),
  body("email").isEmail().withMessage("Please enter valid email"),
  body("password")
    .isLength({ min: 5, max: 20 })
    .withMessage("Password length must between 5 to 20 characters"),
  body("confirmPassword")
    .custom((value, { req }) => value === req.body.password)
    .withMessage("The passwords do not match"),
];

module.exports = {
  loginValidator,
  signupValidator,
};
