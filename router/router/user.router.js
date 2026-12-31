const { Router } = require("express");

const userRouter = Router();

userRouter.get("/", (req, res, next) => {
  res.send(`success ${req.time}`);
});

userRouter.get("/all", (req, res, next) => {
  res.send(`success ${req.time}`);
});

userRouter.post("/", (req, res, next) => {
  res.send(`success ${req.time}`);
});

userRouter.delete("/", (req, res, next) => {
  res.send(`success ${req.time}`);
});

userRouter.patch("/", (req, res, next) => {
  res.send(`success ${req.time}`);
});

userRouter.put("/", (req, res, next) => {
  res.send(`success ${req.time}`);
});

module.exports = userRouter;
