import axios from "axios";
import dotenv from "dotenv";
import { savePredictionModel } from "../models/predictModel.js";

dotenv.config();

const PREDICT_URL = process.env.PREDICT_URL;

const predictNews = async (req, res) => {
  const { text } = req.body;
  const userId = req.userId;

  try {
    const response = await axios.post(PREDICT_URL, {
      text,
    });

    const { news, prediction, confidence } = response.data;

    await savePredictionModel({ userId, news, prediction, confidence });

    res.status(200).json({
      message: "Prediksi berhasil.",
      data: { news, prediction, confidence },
    });
  } catch (error) {
    if (error.response && error.response.data && error.response.data.detail) {
      return res.status(400).json({ message: error.response.data.detail });
    }
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

export { predictNews };
