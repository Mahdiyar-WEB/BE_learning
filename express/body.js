const express = require("express");

const app = express();

app.use(express.json()) // to parse raw(json) body
app.use(express.urlencoded()) // to parse urlencoded body

app.post("/body", (req, res) => {
  const body = req.body;
  console.log("🚀 ~ body:", body)
  res.send(req.body);
});

app.listen(3000, () => console.log("app lunched on port 3000"));
