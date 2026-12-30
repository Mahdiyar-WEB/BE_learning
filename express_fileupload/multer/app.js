const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const { fileUpload, blogUpload } = require("./middleware/multer");

const app = express();

app.use(express.json());
app.use(express.urlencoded());
app.use("/public", express.static("public/uploads")); //to allow display this route in browser

app.post("/upload/none", fileUpload.none(), (req, res, next) => {
  //just to handle multi party request in express without sending file, because we need a module to parse multi party requests
  try {
    res.send(req.body);
  } catch (error) {
    next(error);
  }
});

app.post("/upload/single", fileUpload.single("image"), (req, res, next) => {
  //single method for uploading single file and image for name of file
  try {
    res.send(req.file);
    // {
    //     "fieldname": "image",
    //     "originalname": "icons8-success-192.gif",
    //     "encoding": "7bit",
    //     "mimetype": "image/gif",
    //     "path": "public\\uploads\\icons8-success-192_1796579405446.gif",
    //     "destination": "public/uploads",
    //     "filename": "icons8-success-192_1796579405446.gif",
    //     "size": 80626
    // }
  } catch (error) {
    next(error);
  }
});

app.post("/upload/multi", fileUpload.array("image", 5), (req, res, next) => {
  //array method for uploading multiple files and image for name of file the second arg is maxCount
  //the format and size validation will apply for each uploaded item
  try {
    res.send(req.files);
    //     [
    //     {
    //         "fieldname": "image",
    //         "originalname": "Games Wallpapers_Downloadha (4).jpg",
    //         "encoding": "7bit",
    //         "mimetype": "image/jpeg",
    //         "path": "public\\uploads\\games-wallpapers_downloadha-(4)_1796583454590.jpg",
    //         "destination": "public/uploads",
    //         "filename": "games-wallpapers_downloadha-(4)_1796583454590.jpg",
    //         "size": 770709
    //     },
    //     {
    //         "fieldname": "image",
    //         "originalname": "Games Wallpapers_Downloadha (5).jpg",
    //         "encoding": "7bit",
    //         "mimetype": "image/jpeg",
    //         "path": "public\\uploads\\games-wallpapers_downloadha-(5)_1796583454608.jpg",
    //         "destination": "public/uploads",
    //         "filename": "games-wallpapers_downloadha-(5)_1796583454608.jpg",
    //         "size": 962216
    //     }
    // ]
  } catch (error) {
    next(error);
  }
});

app.post(
  "/upload/multi-fields{/:title}",
  blogUpload.fields([
    { name: "bodyImage", maxCount: 3 },
    { name: "headerImage", maxCount: 1 },
  ]),
  (req, res, next) => {
    //fields method for uploading multiple files with defined max count and name
    //the format and size validation will apply for each uploaded item
    try {
      res.send(req.files);
    } catch (error) {
      next(error);
    }
  },
);
// also can use fileUpload.any to handle all files without validation
app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 - express file upload"),
);
