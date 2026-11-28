const express = require("express");
const morgan = require("morgan"); // morgan is just informational middleware to log ip,method,status,url,response time

const app = express();

//** combined recommended
// app.use(morgan("tiny")); // output: GET / 200 17 - 0.943 ms
// app.use(morgan("short")); // output: ::1 - GET / HTTP/1.1 200 17 - 0.994 ms
// app.use(morgan("common")); // output: ::1 - - [28/Nov/2026:16:09:53 +0000] "GET / HTTP/1.1" 200 17
// app.use(morgan("dev")); // output: GET / 200 0.217 ms - 17
app.use(morgan("combined")); // output: ::1 - - [28/Nov/2026:16:10:54 +0000] "GET / HTTP/1.1" 200 17 "-" "PostmanRuntime/7.53.0"

app.get("/", (req, res) => {
  res.send("response from get");
});

app.listen(3000, () => console.log("Middleware Learning lunched on port 3000"));
