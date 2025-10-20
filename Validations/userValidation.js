const Joi = require("joi");

const validateUser = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    role: Joi.string().valid("Admin", "Pharmacist").required(),
    contact: Joi.string().allow("", null),
    password: Joi.string().min(6).required(),
    salary: Joi.number().optional(),
  });

  return schema.validate(data);
};

module.exports = validateUser;
