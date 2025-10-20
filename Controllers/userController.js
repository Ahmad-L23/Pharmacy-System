const{User} = require("../Models/User");
const asyncHandler = require("express-async-handler")
const userValidation = require("../Validations/userValidation");



/**
 *  @desc    Get All Users
 *  @route   /api/users
 *  @method  GET
 *  @access  private (only admin)
 */
module.exports.getAllUsers = asyncHandler(async(req,res) =>{

    const user = await User.find().select("-password");
    res.status(200).json(user);
})

/**
 *  @desc    Get users by id
 *  @route   /api/users:id
 *  @method  GET
 *  @access  private (only admin)
 */
module.exports.getUserByID = asyncHandler(async(req,res) =>{

    const user = await User.findById(req.params.id).select("-password");
    if(user)
    {
      return  res.status(200).json(user);
    }

    return res.status(401).json({message: "user not found"});
})


/**
 * @desc    Update user
 * @route   PUT /api/users/:id
 * @access  private (admin)
 */
module.exports.updateUser = asyncHandler(async (req, res) => {
  const { error } = userValidation(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  // Update fields
  if (req.body.name) user.name = req.body.name;
  if (req.body.role) user.role = req.body.role;
  if (req.body.contact) user.contact = req.body.contact;
  if (req.body.salary) user.salary = req.body.salary;

  // Hash new password if provided
  if (req.body.password) {
    user.password = await user.hashPassword(req.body.password);
  }

  await user.save();
  res.status(200).json({ message: "User updated successfully", user });
});
