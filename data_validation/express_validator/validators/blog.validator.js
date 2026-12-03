const { param } = require("express-validator");

const blogIdValidator = () =>
  param("id").isMongoId().withMessage("Please enter valid blog id");

module.exports = {
  blogIdValidator,
};
