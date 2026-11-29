const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello there!");
});

// in the end of routes we can handle 404 errors like this
app.use((req, res, next) => {
  res.status(404).json({
    message: "API route not found",
    error: {
      statusCode: res.statusCode,
      message: "this route is not developed on BE",
    },
  });
});

app.listen(3000, () => console.log("server is up , notFound.js"));
