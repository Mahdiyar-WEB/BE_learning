const express = require("express");
const { notFound, globalError } = require("./middleware/error");

const app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use("/public", express.static("public/uploads")); //to allow display this route in browser

app.post("/upload", (req, res, next) => {});

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express-fileupload"),
);
