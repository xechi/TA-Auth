import bcrypt from "bcrypt";
import {
  registrationAuthModel,
  loginAuthModel,
  logoutAuthModel,
} from "../models/authModel.js";
import { generateToken } from "../services/jwtService.js";

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await loginAuthModel(email);
    if (existingUser) {
      return res.status(400).json({ message: "Email sudah terdaftar." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await registrationAuthModel(name, email, hashedPassword);

    res.status(201).json({ message: "Akun berhasil dibuat." });
  } catch (error) {
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await loginAuthModel(email);
    if (!existingUser) {
      return res.status(404).json({ message: "Email tidak terdaftar." });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Kata sandi salah." });
    }

    const token = generateToken(existingUser);
    res.status(200).json({ message: "Berhasil masuk.", token });
  } catch (error) {
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

const logout = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(400).json({ message: "Token tidak disertakan." });
    }

    await logoutAuthModel(token);
    res.status(200).json({ message: "Berhasil keluar." });
  } catch (error) {
    res.status(500).json({ message: "Kesalahan Server Internal." });
  }
};

export { register, login, logout };
