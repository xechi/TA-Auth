import express from "express";
import { getUser } from "../controllers/userController.js";
import { auth } from "../middlewares/authentication.js";

const router = express.Router();

router.get("/user", auth, getUser);

export default router;
