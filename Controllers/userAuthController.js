const asyncHandler = require("express-async-handler");
const { User } = require("../Models/User");
const userValidation = require("../Validations/userValidation");

/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Private (Admin only)
 */
const registerUser = asyncHandler(async (req, res) => {
  const { error } = userValidation(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { name, role, contact, password, salary } = req.body;

  const userExists = await User.findOne({ name });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const newUser = new User({ name, role, contact, password, salary });
  await newUser.save(); // password hashed automatically via pre-save
  
  const userObj = newUser.toObject();
  delete userObj.password; // remove password

  res.status(201).json({
    
    user: userObj,
    token: newUser.generateToken(),
  });
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = asyncHandler(async (req, res) => {
  const { name, password } = req.body;

  const user = await User.findOne({ name });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

  const userObj = user.toObject();
  delete userObj.password; // remove password

  res.status(200).json({
    user: userObj,
    token: user.generateToken(),
  });
});

module.exports = {
  registerUser,
  loginUser,
};
