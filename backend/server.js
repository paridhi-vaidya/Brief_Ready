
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
      message: "Backend and TiDB connected successfully."
    });
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({
      status: "error",
      message: "Database connection failed."
    });
  }
});

app.use("/api/briefs", briefRoutes);

export default app;
