import { getUserModel } from "../models/userModels.js";

const getUser = async (req, res) => {
  const userId = req.userId;
  try {
    const data = await getUserModel(userId);

    if (!data) {
      res.status(404).json({ message: "Data tidak ditemukan." });
    } else {
      res
        .status(200)
        .json({ message: "Sukses mengambil data pengguna.", data: data });
    }
  } catch (error) {
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

export { getUser };
