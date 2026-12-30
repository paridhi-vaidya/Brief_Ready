import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import briefRoutes from "./routes/briefRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "BriefReady API is running." });
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({
      status: "success",
      message: "Backend and MySQL connected successfully."
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Database connection failed."
    });
  }
});

app.use("/api/briefs", briefRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`BriefReady backend running at http://localhost:${PORT}`);
});