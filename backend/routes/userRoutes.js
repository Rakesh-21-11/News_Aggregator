const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET USER PROFILE
router.get("/:id", (req, res) => {
  const userId = req.params.id;

  const sql = `
    SELECT id, name, email, created_at
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching profile"
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(result[0]);
  });
});

module.exports = router;