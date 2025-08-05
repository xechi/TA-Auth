import express from "express";
import { predictNews } from "../controllers/predictController.js";
import { validate } from "../middlewares/validate.js";
import { predictValidate } from "../validations/predictSchema.js";
import { auth } from "../middlewares/authentication.js";

const router = express.Router();

router.post("/predict", auth, validate(predictValidate), predictNews);

export default router;
