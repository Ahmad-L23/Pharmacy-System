// models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, enum: ["Admin", "Pharmacist"], required: true },
    contact: { type: String },
    password: { type: String, required: true },
    salary: { type: Number },
  },
  { timestamps: true }
);

// Reusable method to hash password
UserSchema.methods.hashPassword = async function (plainPassword) {
  const salt = await bcrypt.genSalt(12);
  return await bcrypt.hash(plainPassword, salt);
};

// Hash password before saving if new or modified
UserSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await this.hashPassword(this.password);
  }
  next();
});

// Instance method to compare password
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Instance method to generate JWT
UserSchema.methods.generateToken = function () {
  return jwt.sign(
    { id: this._id, role: this.role, name: this.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const User = mongoose.model("User", UserSchema);

module.exports = {
  User,
  UserSchema,
};
