const express = require("express");
const { notFound, globalError } = require("./middleware/error");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.post("/login", (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {}
});
app.post("/signup", (req, res, next) => {
  try {
    res.send(req.body);
  } catch (error) {}
});

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express-validation"),
);
