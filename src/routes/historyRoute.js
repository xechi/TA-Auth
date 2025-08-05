import express from "express";
import { getHistory } from "../controllers/historyController.js";
import { auth } from "../middlewares/authentication.js";

const router = express.Router();

router.get("/history", auth, getHistory);

export default router;
