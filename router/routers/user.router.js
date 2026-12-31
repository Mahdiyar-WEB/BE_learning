const { Router } = require("express");
const {
  getUser,
  deleteUser,
  updateUser,
  createUser,
} = require("../controllers/user.controller");

const userRouter = Router();

userRouter.get("/", getUser);

userRouter.post("/", createUser);

userRouter.delete("/", deleteUser);

userRouter.patch("/", updateUser);

module.exports = userRouter;
