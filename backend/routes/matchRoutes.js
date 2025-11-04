// routes/matchRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { findMatches } from "../utils/matchEngine.js";

const router = express.Router();

// 💞 Get top recommended matches
router.get("/recommendations", protect, async (req, res) => {
  try {
    const matches = await findMatches(req.user.id, 5);
    res.json({
      msg: "Top matches found 💕",
      count: matches.length,
      matches,
    });
  } catch (err) {
    console.error("Match route error:", err);
    res.status(500).json({
      msg: "Server error while finding matches.",
      error: err.message,
    });
  }
});

export default router;
