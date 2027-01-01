const express = require("express");
const serveIndex = require("serve-index");

const app = express();
app.use(express.json());
app.use(express.urlencoded());

app.use("/ftp", serveIndex("public/ftp")); // to display existing files in public/ftp in /ftp route
app.use("/ftp", express.static("public/ftp"));  // allow open files when selected (without this line if you click to open it will return 404 error)

app.listen(3000, () => console.log("app lunched on port 3000"));
