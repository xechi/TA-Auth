import Joi from "joi";

const loginValidate = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Email harus berupa alamat email yang valid.",
    "string.empty": "Email diperlukan.",
  }),

  password: Joi.string().required().messages({
    "string.empty": "Kata sandi diperlukan.",
  }),
});

export { loginValidate };
