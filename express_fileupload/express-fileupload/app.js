const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const fileUpload = require("express-fileupload");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use("/public", express.static("public/uploads")); //to allow display this route in browser
app.use(fileUpload({ abortOnLimit: true, limits: { fileSize: 4e6 } })); //abortOnLimit will throw error if file size is greater than limit

app.post("/upload-buffer", (req, res, next) => {
  if (req.files.length === 0) {
    throw new Error("Please upload your file");
  }

  const image = req.files.image;
  const whiteListFormats = [".png", ".jpg", ".jpeg", ".webp", ".gif"];
  const ext = path.extname(image.name);
  if (!whiteListFormats.includes(ext)) {
    throw new Error("Please enter valid file format");
  } else {
    const destination = path.join(
      __dirname,
      "public",
      "upload",
      image.name.replace(ext, "").split(" ").join("_") + "_" + Date.now() + ext,
    );
    const buffer = Buffer.from(image.data);

    fs.writeFileSync(destination, buffer);
    res.send(req.files);
  }
});

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express-fileupload"),
);
