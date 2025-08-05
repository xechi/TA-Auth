import { getHistoryModel } from "../models/historyModel.js";

const getHistory = async (req, res) => {
  const userId = req.userId;

  try {
    const history = await getHistoryModel(userId);

    res.status(200).json({
      message: "Riwayat prediksi berhasil diambil.",
      data: history,
    });
  } catch (error) {
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

export { getHistory };
