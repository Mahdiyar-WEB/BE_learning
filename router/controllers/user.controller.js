const getUser = (req, res, next) => {
  res.send("get user");
};

const createUser = (req, res, next) => {
  res.send("create user");
};

const deleteUser = (req, res, next) => {
  res.send("delete user");
};

const updateUser = (req, res, next) => {
  res.send("update user");
};

module.exports = {
  getUser,
  createUser,
  deleteUser,
  updateUser,
};
