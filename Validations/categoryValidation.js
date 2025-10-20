const Joi = require("joi");

const categoryValidationSchema = Joi.object({
  Name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.base": "Category name must be a text value",
      "string.empty": "Category name is required",
      "string.min": "Category name must be at least 2 characters long",
      "string.max": "Category name must be less than 50 characters",
      "any.required": "Category name is required"
    })
});

module.exports = { categoryValidationSchema };
