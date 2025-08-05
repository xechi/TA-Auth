import express from "express";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import predictRoute from "./routes/predictRoute.js";
import historyRoute from "./routes/historyRoute.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log("Logs occurred request to:", req.method, req.path);
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({ message: "API Aktif" });
});

app.use(authRoute);
app.use(userRoute);
app.use(predictRoute);
app.use(historyRoute);

export default app;
