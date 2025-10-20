const{Category} = require("../Models/Category");
const asyncHandler = require("express-async-handler")
const { categoryValidationSchema } = require("../Validations/categoryValidation");
/** 
 * @desc Get all category
 * @route api/categories
 * @method GET
 * @access Public 
*/
module.exports.getAllCategories = asyncHandler(async(req,res) =>{
    const categories = await Category.find();
    res.status(200).json(categories);
})


/**
 * @desc Get Category by id
 * @route api/categories/:id
 * @method GET
 * @access public
 */
module.exports.getCategoryById = asyncHandler(async(req, res) =>{
    const category = await Category.findById(req.params.id)
    if(category)
    {
        return res.status(200).json(category);
    }
    return res.status(404).json({message: "category not found"})
})

/**
 * @desc Get Category by Name
 * @route api/categories/:name
 * @method GET
 * @access public
 */
module.exports.getCategoryByName = asyncHandler(async (req, res) => {
  const { Name } = req.params;

  const { error } = categoryValidationSchema.validate({ Name });
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const category = await Category.findOne({ Name });

  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  return res.status(200).json({
    categoryId: category._id,
    name: category.Name,
  });
});


/**
 * @desc add new category
 * @route api/categories
 * @method POST
 * @access public 
 */
module.exports.addNewCategory = asyncHandler(async(req,res) => {
    const { error } = categoryValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
    const {Name} = req.body;
    const NameExist = await Category.findOne({Name});
    if(NameExist)
        return res.status(400).json({message: "Category already exist"})
    
    const newCategory = new Category({Name});
    await newCategory.save();
    const categoryId = newCategory._id;
    return res.status(201).json({
        categoryId
  });

})

/**
 * @desc Update Category
 * @route api/categories/:id
 * @method PUT
 * @access public
 */
module.exports.updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const { error } = categoryValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  if(!req.Name)
    return res.status(400).json({message: "name is required"});
  const { Name } = req.body;

  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  const nameExists = await Category.findOne({ Name, _id: { $ne: id } });
  if (nameExists) {
    return res.status(400).json({ message: "Category name already exists" });
  }

  category.Name = Name;
  await category.save();

  return res.status(200).json({
    message: "Category updated successfully",
    categoryId: category._id,
    name: category.Name
  });
});


/**
 * @desc Delete Category
 * @route api/categories/:id
 * @method DELETE
 * @access public
 */
module.exports.deleteCategory = asyncHandler(async (req, res) => {
  
if(!req.params.id)
    return res.status(400).json({message:"id is required"});
    
const { id } = req.params;

  const category = await Category.findById(id);

  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  await Category.findByIdAndDelete(id);

  return res.status(200).json({ message: "Category deleted successfully" });
});