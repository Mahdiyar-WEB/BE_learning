const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    fs.mkdirSync("public/uploads", { recursive: true }); //create folder if not exist   
    cb(null, "public/uploads"); //uploads folder in public folder
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const filename =
      file.originalname.replace(ext, "").toLowerCase().split(" ").join("-") +
      "_" +
      Date.now() +
      ext;
    cb(null, filename);
  },
});

const fileUpload = multer({
  storage: storage,
});

module.exports = { fileUpload };
