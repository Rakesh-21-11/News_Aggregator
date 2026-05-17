const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const checkUser = "SELECT * FROM users WHERE email = ?";
    db.query(checkUser, [email], async (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });

      if (result.length > 0) {
        return res.status(400).json({
          message: "User already exists"
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const sql =
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

      db.query(
        sql,
        [name, email, hashedPassword],
        (err, result) => {
          if (err) {
            return res.status(500).json({
              message: "Signup failed"
            });
          }

          res.json({
            message: "Signup successful"
          });
        }
      );
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

// LOGIN
router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (result.length === 0) {
        return res.status(400).json({
          message: "User not found"
        });
      }

      const user = result[0];

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid password"
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email
        },
        "secretkey",
        { expiresIn: "7d" }
      );

      res.json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;