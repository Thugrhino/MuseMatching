// routes/matchRoutes.js
import express from "express";
import { getRecommendations } from "../controllers/matchController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ define route
router.get("/recommendations", protect, getRecommendations);

export default router;
