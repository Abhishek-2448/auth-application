import express from "express";
import testRoutes from "./routes/testRoutes.js";
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing in environment variables");
  process.exit(1);
}
if (!process.env.FRONTEND_URL) {
  console.error("FRONTEND_URL is missing in environment variables");
  process.exit(1);
}
const app = express();
app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);

app.use(express.json());
if (process.env.NODE_ENV !== "production") {
  app.use("/api/test", testRoutes);
}

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  return res.status(404).json({
    message: "Route not found",
  });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err);

  return res.status(500).json({
    message: "Internal server error. Please try again later.",
  });
});

const startServer = async () => {
  try {
    await pool.query("SELECT 1");

    console.log("MySQL connected successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  } catch (error) {
    console.log("Database connection failed:", error.message);
    process.exit(1);
  }
};

startServer();
