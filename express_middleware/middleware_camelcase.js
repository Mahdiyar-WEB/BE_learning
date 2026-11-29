// sample of import camelCase without using ES module
const camelCase = (...args) =>
  import("camelcase-keys").then(({ default: camelcaseKeys }) =>
    camelcaseKeys(...args),
  );

const express = require("express");

const app = express();

const camelCaseConverter = async (req, res, next) => {
  req.body = await camelCase(req.body);
  req.query = await camelCase(req.query);
  req.params = await camelCase(req.params);
  next();
};

app.use(express.json());
app.use(camelCaseConverter);

app.post("/camelCase", (req, res) => {
  res.send({
    body: req.body,
    query: req.query,
    params: req.params,
  });
});

app.listen(3000, () =>
  console.log("app lunched on port 3000 - camelCase middleware"),
);
