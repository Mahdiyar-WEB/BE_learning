const express = require("express");

const app = express();

const checkAuth = (req, res, next) => {
  const { username, password } = req.query;
  if (!!username && !!password) {
    if (username === "mahdiyar" && password === "1234") {
      next(); // pass the middleware
    } else {
      res.send("username or password is incorrect");
    }
  } else {
    res.send("Auth is failed - didn't received username or password");
  }
};

const checkAccess = (req, res, next) => {
  const { role } = req.query;
  if (!!role && role === "admin") {
    next();
  } else {
    res.send("just admin role can use this route");
  }
};

app.get("/login", checkAuth, checkAccess, (req, res) => {
  // we can use unlimited middleware logic for our route
  res.send("Successful login");
});

app.listen(3000, () => console.log("Middleware Learning lunched on port 3000"));
