const express = require("express");
const router = express.Router();
const { getAllCategories, getCategoryById, getCategoryByName, addNewCategory, updateCategory, deleteCategory } = require("../Controllers/categoryController");


router
  .route("/categories")
  .get(getAllCategories)
  .post(addNewCategory);

router
  .route("/categories/id/:id")
  .get(getCategoryById)
  .put(updateCategory)
  .delete(deleteCategory);

router.get("/categories/Name/:Name", getCategoryByName);

module.exports = router;
