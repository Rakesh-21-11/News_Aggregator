const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true
    },

    title: {
      type: String,
      required: true
    },

    description: String,

    url: {
      type: String,
      required: true
    },

    image: String
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Bookmark", bookmarkSchema);