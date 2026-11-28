const express = require("express");

const app = express();

app.use(express.json()); // its a middleware that parse the body
app.use(express.urlencoded()); // its a middleware that parse the body

//*** these middleware logics will applies on all routes */

app.use((req, res, next) => {
  console.log("middleware 1");
  next();
});

app.use((req, res, next) => {
  console.log("middleware 2");
  next();
});

app.use(
  // we can use middlewares inside one app.use
  (req, res, next) => {
    console.log("middleware 3");
    next();
  },
  (req, res, next) => {
    console.log("middleware 4");
    next();
  },
);

app.get("/", (req, res) => {
  res.send("response from get");
});

app.listen(3000, () => console.log("Middleware Learning lunched on port 3000"));
