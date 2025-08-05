import { tokenBlacklistedModel } from "../models/authModel.js";
import { verifyToken } from "../services/jwtService.js";

const auth = async (req, res, next) => {
  try {
    const authHeaders = req.headers["authorization"];
    if (!authHeaders) {
      return res.status(401).json({ message: "Diperlukan autentikasi." });
    }

    const token = authHeaders.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token tidak ditemukan." });
    }

    const blacklistEntry = await tokenBlacklistedModel(token);
    if (blacklistEntry) {
      return res.status(403).json({
        message: "Token Anda diblokir. Silakan masuk lagi.",
      });
    }

    const decoded = verifyToken(token);
    req.userId = decoded.userId;

    next();
  } catch (err) {
    return res
      .status(403)
      .json({ message: "Token tidak valid atau kedaluwarsa" });
  }
};

export { auth };
