const { Router } = require("express");
const {
  getBlog,
  createBlog,
  deleteBlog,
  updateBlog,
} = require("../controllers/blog.controller");

const blogRouter = Router();

blogRouter.get("/", getBlog);

blogRouter.post("/", createBlog);

blogRouter.delete("/", deleteBlog);

blogRouter.patch("/", updateBlog);

module.exports = blogRouter;
