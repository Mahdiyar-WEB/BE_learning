const express = require("express");

const app = express();

app.get("/", (req, res) => {
  console.log(number); // error

  res.send("Hello there!");
});

app.get("/throw{/:id}", (req, res) => {
  const { id } = req.params;
  if (id == 1) {
    throw { status: 404, message: "params should not be 1" }; // throw error with status and message
  }
  if (id == 2) {
    throw { status: 404, message: "params should not be 2" }; // throw error with status and message
  }
  if (id == 3) {
    throw { status: 404, message: "params should not be 3" }; // throw error with status and message
  }
  res.send("Hello there!");
});

app.get("/tryCatch{/:id}", (req, res, next) => {
  try {
    const { id } = req.params;
    if (id == 1) {
      throw { status: 404, message: "params should not be 1" }; // throw error with status and message through catch
    }
    if (id == 2) {
      throw { status: 404, message: "params should not be 2" }; // throw error with status and message through catch
    }
    if (id == 3) {
      throw { status: 404, message: "params should not be 3" }; // throw error with status and message through catch
    }
    res.send("Hello there!");
  } catch (error) {
    next(error);
  }
});

// global error middleware should have 4 args like below
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    message: "Internal Server Error",
    error: {
      statusCode: error.status || 500,
      message: error.message,
    },
  });
});

app.listen(3000, () => console.log("server is up , global_error.js"));
