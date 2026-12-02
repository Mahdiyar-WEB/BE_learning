const { body } = require("express-validator");

const loginValidator = () => [
  body("email").isEmail().withMessage("Please enter valid email"),
  body("password")
    .isLength({ min: 5, max: 20 })
    .withMessage("Password length must between 5 to 20 characters"),
];

module.exports = {
  loginValidator,
};
