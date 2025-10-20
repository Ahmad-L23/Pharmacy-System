const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const { User } = require("../Models/User");

// Verify token from headers only
const verifyToken = asyncHandler(async (req, res, next) => {
  const token = req.headers.token; // token must be sent in headers

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(401).json({ message: "Not authorized" });

    req.user = user; // attach user to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
});

// Allow only admins
const admin = (req, res, next) => {
  if (req.user && req.user.role === "Admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied: Admins only" });
  }
};

// Allow user himself or admin
const userOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "Admin" || req.user._id.toString() === req.params.id)) {
    next();
  } else {
    res.status(403).json({ message: "Access denied" });
  }
};

module.exports = {
  verifyToken,
  admin,
  userOrAdmin,
};
