import express from "express";
import { saveProfile, getMyProfile } from "../controllers/profileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🪄 POST or PUT -> create/update profile
router.post("/save", protect, saveProfile);

// 🩶 GET -> fetch user’s own profile
router.get("/me", protect, getMyProfile);

export default router;
