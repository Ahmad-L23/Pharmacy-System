const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../Controllers/userAuthController");
const { verifyToken, admin } = require("../middlewares/verfiyToken");

// Admin-only route to register a new user
router.post("/register", registerUser);

// Public route to login
router.post("/login", loginUser);

module.exports = router;
