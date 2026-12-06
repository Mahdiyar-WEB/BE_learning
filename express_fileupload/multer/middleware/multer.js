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
    const whiteListFormats = [".png", ".jpg", ".jpeg", ".webp", ".gif"];
    if (whiteListFormats.includes(ext)) {
      const filename =
        file.originalname.replace(ext, "").toLowerCase().split(" ").join("-") +
        "_" +
        Date.now() +
        ext;
      cb(null, filename);
    } else {
      cb(
        new Error(
          `only ${whiteListFormats.join(" ").toString()} formats are allowed`,
        ),
      );
    }
  },
});

const fileUpload = multer({
  storage: storage,
  limits: {
    fileSize: 1e6, // 1 MB
  },
});

module.exports = { fileUpload };
