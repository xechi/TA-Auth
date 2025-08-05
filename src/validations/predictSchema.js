import Joi from "joi";

const predictValidate = Joi.object({
  text: Joi.string().required().messages({
    "string.empty": "Teks diperlukan.",
  }),
});

export { predictValidate };
