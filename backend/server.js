import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import matchRoutes from "./routes/matchRoutes.js"; // 👈 must be below imports

dotenv.config();

const app = express(); // 👈 this must come BEFORE using routes

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

console.log("🛠 Registering matchRoutes...");

app.use("/api/match", matchRoutes); // 👈 now this is correct!

// Test route
app.get("/", (req, res) => {
  res.json({ ok: true, msg: "MuseMatching backend says hi ✨" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
