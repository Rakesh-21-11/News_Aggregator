const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ADD BOOKMARK
router.post("/add", (req, res) => {
  const { user_id, title, description, url, image } = req.body;

  const checkSql =
    "SELECT * FROM bookmarks WHERE user_id = ? AND url = ?";

  db.query(checkSql, [user_id, url], (err, existing) => {
    if (err) {
      return res.status(500).json({
        message: "Database error"
      });
    }

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Already bookmarked"
      });
    }

    const insertSql = `
      INSERT INTO bookmarks (user_id, title, description, url, image)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [user_id, title, description, url, image],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            message: "Bookmark save failed"
          });
        }

        res.json({
          message: "Bookmark saved"
        });
      }
    );
  });
});

// GET USER BOOKMARKS
router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = "SELECT * FROM bookmarks WHERE user_id = ?";

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching bookmarks"
      });
    }

    res.json(result);
  });
});

// DELETE BOOKMARK
router.delete("/:id", (req, res) => {
  const bookmarkId = req.params.id;

  const sql = "DELETE FROM bookmarks WHERE id = ?";

  db.query(sql, [bookmarkId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Delete failed"
      });
    }

    res.json({
      message: "Bookmark removed"
    });
  });
});

module.exports = router;