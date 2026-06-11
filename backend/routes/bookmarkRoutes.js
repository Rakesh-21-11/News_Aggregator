const express = require("express");
const router = express.Router();

const Bookmark = require("../models/Bookmark");

// ADD BOOKMARK
router.post("/add", async (req, res) => {
  try {
    const { user_id, title, description, url, image } = req.body;

    const existingBookmark = await Bookmark.findOne({
      user_id,
      url
    });

    if (existingBookmark) {
      return res.status(400).json({
        message: "Already bookmarked"
      });
    }

    await Bookmark.create({
      user_id,
      title,
      description,
      url,
      image
    });

    res.json({
      message: "Bookmark saved"
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Bookmark save failed"
    });
  }
});

// GET USER BOOKMARKS
router.get("/:userId", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      user_id: req.params.userId
    });

    res.json(bookmarks);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching bookmarks"
    });
  }
});

// DELETE BOOKMARK
router.delete("/:id", async (req, res) => {
  try {
    await Bookmark.findByIdAndDelete(req.params.id);

    res.json({
      message: "Bookmark removed"
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Delete failed"
    });
  }
});

module.exports = router;