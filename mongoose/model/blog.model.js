const { Schema, model } = require("mongoose");

//create blog schema
const BlogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minLength: 5 },
    body: { type: String, required: true, trim: true, minLength: 15 },
    show: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    bookmarks: { type: [String], default: [] },
  },
  {
    timestamps: true, // add createdAt and updatedAt fields
  },
);

//create blog model
const BlogModel = model("blog", BlogSchema); // it will add s in the end of model name to create collection in db => blogs

module.exports = {
  BlogModel,
};
