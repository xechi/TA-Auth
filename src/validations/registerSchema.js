import Joi from "joi";

const registerValidate = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Nama diperlukan.",
  }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email diperlukan.",
    "string.email": "Email harus berupa alamat email yang valid.",
  }),

  password: Joi.string().min(8).required().messages({
    "string.empty": "Kata sandi diperlukan.",
    "string.min": "Kata sandi harus minimal 8 karakter.",
  }),

  confirmPassword: Joi.string().required().valid(Joi.ref("password")).messages({
    "any.only": "Kata sandi tidak cocok.",
    "string.empty": "Konfirmasi kata sandi diperlukan.",
  }),
});

export { registerValidate };
