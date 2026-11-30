const express = require("express");
const { notFound, globalError } = require("./middleware/error");
require("./config/mongo.config"); // connect to DB using mongoose

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {});

//Error handling
app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 , learning mongoose"),
);
