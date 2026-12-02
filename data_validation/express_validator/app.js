const express = require("express");
const { notFound, globalError } = require("./middleware/error");

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get('/')

app.use(notFound);
app.use(globalError);

app.listen(3000, () => {
  console.log("app lunched on port 300 , express-validator");
});
