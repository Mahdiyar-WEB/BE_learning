const { param, query } = require("express-validator");

const blogIdValidator = () =>
  param("id").isMongoId().withMessage("Please enter valid blog id");

const queryValidator = () => [
  query("search")
    .optional()
    .notEmpty()
    .isString()
    .withMessage("Please enter a search term")
    .matches(/[a-z]/gi)
    .withMessage("Search must contain only letters"),
  query("sort")
    .optional()
    .isIn(["ASC", "DESC"])
    .withMessage("Invalid sort value, must be either 'ASC' or 'DESC'"),
];

module.exports = {
  blogIdValidator,
  queryValidator,
};
