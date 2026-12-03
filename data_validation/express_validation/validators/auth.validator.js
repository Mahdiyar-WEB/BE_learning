const { Joi } = require("express-validation");

const loginValidator = {
  body: Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Please enter a valid email",
      "string.empty": "Please enter your email",
      "any.required": "Please enter your email",
    }),

    password: Joi.string()
      .required()
      .min(5)
      .max(20)
      .pattern(/^[a-z0-9\-_@]+$/i)
      .messages({
        "string.empty": "Please enter your password",
        "any.required": "Please enter your password",
        "string.min": "Minimum password length should be 5 characters",
        "string.max": "Maximum password length should be 20 characters",
        "string.pattern.base":
          "Your password can only contain letters, numbers, -, _, @",
      }),
  }),
};

const signupValidator = {
  body: Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Please enter a valid email",
      "string.empty": "Please enter your email",
      "any.required": "Please enter your email",
    }),
    fullName: Joi.string()
      .required()
      .min(5)
      .max(20)
      .pattern(/[a-z]/i)
      .messages({
        "string.empty": "Please enter your full name",
        "any.required": "Please enter your full name",
        "string.min": "Minimum password length should be 5 characters",
        "string.max": "Maximum password length should be 20 characters",
        "string.pattern.base": "Your password can only contain letters",
      }),
    password: Joi.string()
      .required()
      .min(5)
      .max(20)
      .pattern(/^[a-z0-9\-_@]+$/i)
      .messages({
        "string.empty": "Please enter your password",
        "any.required": "Please enter your password",
        "string.min": "Minimum password length should be 5 characters",
        "string.max": "Maximum password length should be 20 characters",
        "string.pattern.base":
          "Your password can only contain letters, numbers, -, _, @",
      }),
    confirmPassword: Joi.string()
      .required()
      .valid(Joi.ref("password"))
      .messages({
        "string.empty": "Please confirm your password",
        "any.required": "Please confirm your password",
        "any.only": "Passwords do not match",
      }),
  }),
};

module.exports = {
  loginValidator,
  signupValidator,
};
