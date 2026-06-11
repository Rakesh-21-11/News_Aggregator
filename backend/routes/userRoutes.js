const express = require("express");
const router = express.Router();

const User = require("../models/User");

// GET USER PROFILE
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      created_at: user.createdAt
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching profile"
    });
  }
});

module.exports = router;