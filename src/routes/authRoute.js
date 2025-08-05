import express from "express";
import { register, login, logout } from "../controllers/authController.js";
import { validate } from "../middlewares/validate.js";
import { registerValidate } from "../validations/registerSchema.js";
import { loginValidate } from "../validations/loginSchema.js";
import { auth } from "../middlewares/authentication.js";

const router = express.Router();

router.post("/register", validate(registerValidate), register);
router.post("/login", validate(loginValidate), login);
router.post("/logout", auth, logout);

export default router;
