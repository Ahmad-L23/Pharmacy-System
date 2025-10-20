const express = require("express");
const router = express.Router();
const { getAllUsers, getUserByID, updateUser } = require("../Controllers/userController");
const { verifyToken, admin, userOrAdmin } = require("../middlewares/verfiyToken");

// Admin only
router.get("/users", verifyToken, admin, getAllUsers);

// User himself or admin
router.get("/users/:id", getUserByID);
router.put("/users/:id", verifyToken, userOrAdmin, updateUser);

module.exports = router;
