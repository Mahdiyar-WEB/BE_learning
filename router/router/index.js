const { Router } = require("express");
const userRouter = require("./user.router");
const blogRouter = require("./blog.router");

const allRouters = Router();

//custom middleware for user routes
const userMiddleware = (req, res, next) => {
  req.time = Date.now();
  next();
};

const blogMiddleware = (req, res, next) => {
  req.blogTime = Date.now();
  next();
};

allRouters.use("/user", userMiddleware, userRouter); 


//apply blogMiddleware on all below requests
allRouters.use(blogMiddleware);
allRouters.use("/blog", blogRouter);

module.exports = allRouters;
