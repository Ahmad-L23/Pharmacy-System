const mongoose = require("mongoose");


const CategorySchema = mongoose.Schema(
    {
        Name: {type: String, require: true, unique: true}
    },
    {timestamps: true}
);


const Category = mongoose.model("Category", CategorySchema);

module.exports = {
  Category,
  CategorySchema
};