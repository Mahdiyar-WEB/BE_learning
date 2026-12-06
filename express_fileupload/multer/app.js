const express = require("express");
const multer = require("multer");
const { notFound, globalError } = require("./middleware/error");

const app = express();

app.use(express.json());
app.use(express.urlencoded());
// app.use('/uploads', express.static("uploads")); //to allow display this route in browser

const uploadFile = multer({ dest: "uploads/" });

app.post("/upload", uploadFile.single("image"), (req, res, next) => {
  //single method for uploading single file and image for name of file
  try {
    res.send(req.file);
    //     {
    //     "fieldname": "image",
    //     "originalname": "icons8-success-192.gif", //file name from local machine
    //     "encoding": "7bit",
    //     "mimetype": "image/gif",
    //     "path": "uploads\\47298c090691e8aba41bde5bf1e9cd5e",
    //     "destination": "uploads/",
    //     "filename": "47298c090691e8aba41bde5bf1e9cd5e",
    //     "size": 80626
    // }
  } catch (error) {
    next(error);
  }
});

app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express file upload"),
);
