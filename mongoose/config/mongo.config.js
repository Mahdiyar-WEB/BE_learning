const { default: mongoose } = require("mongoose");

const DB_URL = "mongodb://localhost:27017/mongoose_learning";

mongoose.connect(DB_URL).then(() => console.log("mongoose connected to DB"));
