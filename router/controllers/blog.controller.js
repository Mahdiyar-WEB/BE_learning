const getBlog = (req, res, next) => {
  res.send("get Blog");
};

const createBlog = (req, res, next) => {
  res.send("create Blog");
};

const deleteBlog = (req, res, next) => {
  res.send("delete Blog");
};

const updateBlog = (req, res, next) => {
  res.send("update Blog");
};

module.exports = {
  getBlog,
  createBlog,
  deleteBlog,
  updateBlog,
};
