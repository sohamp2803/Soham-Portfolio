import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import Admin from "./models/Admin.js";
import Portfolio from "./models/Portfolio.js";
import { DEFAULT_PORTFOLIO } from "./seed/defaultPortfolio.js";
import authRoutes from "./routes/auth.js";
import portfolioRoutes from "./routes/portfolio.js";
import uploadRoutes from "./routes/upload.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/soham_portfolio";

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, "");
      if (
        allowedOrigins.includes("*") ||
        allowedOrigins.includes(normalized) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(normalized)
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "5mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    ok: true,
    dbConnected: dbState === 1,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/upload", uploadRoutes);

// Global error handler (including multer errors)
app.use((err, _req, res, _next) => {
  console.error("Server error:", err.message);
  res.status(400).json({ message: err.message || "Unexpected server error." });
});

async function seedIfNeeded() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@soham.dev")
    .toLowerCase()
    .trim();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    await Admin.create({
      name: "Soham Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });
    console.log(`Seeded default admin account: ${adminEmail}`);
  }

  const existingPortfolio = await Portfolio.findOne({ key: "main" });
  if (!existingPortfolio) {
    await Portfolio.create({ key: "main", ...DEFAULT_PORTFOLIO });
    console.log("Seeded default portfolio content.");
  }
}

async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully.");
    await seedIfNeeded();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.error(
      "Make sure MongoDB is running locally or update MONGODB_URI in backend/.env"
    );
  }

  app.listen(PORT, () => {
    console.log(`Portfolio API server running on http://localhost:${PORT}`);
  });
}

start();
