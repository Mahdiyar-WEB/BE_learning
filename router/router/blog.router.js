const { Router } = require("express");

const blogRouter = Router();

blogRouter.get("/", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

blogRouter.get("/all", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

blogRouter.post("/", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

blogRouter.delete("/", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

blogRouter.patch("/", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

blogRouter.put("/", (req, res, next) => {
  res.send(`success ${req.blogTime}`);
});

module.exports = blogRouter;
