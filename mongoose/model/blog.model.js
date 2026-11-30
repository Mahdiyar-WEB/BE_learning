const { Schema, model } = require("mongoose");

//create blog schema
const BlogSchema = new Schema(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
    show: { type: Boolean, default: false },
    likes: { type: Number, default: 0 },
    bookmarks: { type: [String], default: [] },
  },
  {
    timestamps: true, // add createdAt and updatedAt fields
  },
);

//create blog model
const BlogModel = model("blog", BlogSchema);

module.exports = {
  BlogModel,
};
