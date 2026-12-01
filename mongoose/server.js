const express = require("express");
const { notFound, globalError } = require("./middleware/error");
const { BlogModel } = require("./model/blog.model");
const { isValidObjectId } = require("mongoose");
const omitEmpty = require("omit-empty");
require("./config/mongo.config"); // connect to DB using mongoose

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
  res.send(`try this routes: 
        /create with POST method to create blog
        `);
});

app.post("/create", async (req, res, next) => {
  try {
    const { title, body } = req.body;
    const result = await BlogModel.create({ title, body });

    res.send(result);
    //{
    //    "title": "Blog 1 - title",
    //    "body": "Blog 1 - body",
    //    "show": false,
    //    "likes": 0,
    //    "bookmarks": [],
    //    "_id": "6b0d8e8e0367b9cb15745cf3",
    //    "createdAt": "2026-11-30T14:56:14.152Z",
    //    "updatedAt": "2026-11-30T14:56:14.152Z",
    //    "__v": 0
    //}
  } catch (error) {
    next(error);
  }
});

app.post("/new", async (req, res, next) => {
  try {
    const { title, body } = req.body;
    const newBlog = new BlogModel({ title, body });
    await newBlog.save(); // save after receiving inputs
    res.send(newBlog);
    //{
    //    "title": "Blog 1 - title",
    //    "body": "Blog 1 - body",
    //    "show": false,
    //    "likes": 0,
    //    "bookmarks": [],
    //    "_id": "6b0d8e8e0367b9cb15745cf3",
    //    "createdAt": "2026-11-30T14:56:14.152Z",
    //    "updatedAt": "2026-11-30T14:56:14.152Z",
    //    "__v": 0
    //}
  } catch (error) {
    next(error);
  }
});

app.post("/insertMany", async (req, res, next) => {
  try {
    const blogs = req.body;
    const result = await BlogModel.insertMany(blogs);

    res.send(result);
    //{
    //    "title": "Blog 1 - title",
    //    "body": "Blog 1 - body",
    //    "show": false,
    //    "likes": 0,
    //    "bookmarks": [],
    //    "_id": "6b0d8e8e0367b9cb15745cf3",
    //    "createdAt": "2026-11-30T14:56:14.152Z",
    //    "updatedAt": "2026-11-30T14:56:14.152Z",
    //    "__v": 0
    //}
  } catch (error) {
    next(error);
  }
});

// get all
app.get("/blogs", async (req, res) => {
  try {
    const result = await BlogModel.find({});

    res.send(result);
  } catch (error) {
    next(error);
  }
});

// get one
app.get("/blogs{/:id}", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id))
      throw { status: 400, message: "blog id is not valid" };
    const result = await BlogModel.findOne({ _id: id });

    res.send(result);
  } catch (error) {
    next(error);
  }
});

// delete many
app.delete("/blogs", async (req, res, next) => {
  try {
    const blogsId = req.body;
    const result = await BlogModel.deleteMany({ _id: { $in: blogsId } });

    res.send(result);
  } catch (error) {
    next(error);
  }
});

// delete one
app.delete("/blogs{/:id}", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id))
      throw { status: 400, message: "blog id is not valid" };
    const result = await BlogModel.deleteOne({ _id: id });

    res.send(result);
  } catch (error) {
    next(error);
  }
});

// update one with document.save()
app.put("/blogs{/:id}", async (req, res, next) => {
  try {
    const { id } = req.params;

    const newBlogData = omitEmpty(req.body);

    if (!isValidObjectId(id))
      throw { status: 400, message: "blog id is not valid" };

    const blog = await BlogModel.findOne({ _id: id });
    if (!!blog === false)
      throw { status: 400, message: "there is no blog with this id" };

    Object.assign(blog, newBlogData);

    blog.save();

    res.send(blog);
  } catch (error) {
    next(error);
  }
});

// update one with updateOne()
//*** result just return some options like modifiedCount not update blog
//*** if u want to return updated blog as result use BlogModel.findOneAndUpdate()
app.patch("/blogs{/:id}", async (req, res, next) => {
  try {
    const { id } = req.params;

    const newBlogData = omitEmpty(req.body);

    if (!isValidObjectId(id))
      throw { status: 400, message: "blog id is not valid" };

    // const result = await BlogModel.updateOne(
    //   { _id: id },
    //   {
    //     $set: newBlogData,
    //   },
    // );
    // if (result.matchedCount === 0)
    //   throw { status: 400, message: "did not find any blog with this id" };

    const result = await BlogModel.findOneAndUpdate(
      { _id: id },
      {
        $set: newBlogData,
      },
    );

    res.send(result);
  } catch (error) {
    next(error);
  }
});

//Error handling
app.use(notFound);
app.use(globalError);

app.listen(3000, () =>
  console.log("app lunched on port 3000 , learning mongoose"),
);
