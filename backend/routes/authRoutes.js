import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Protected test route
router.get("/me", protect, (req, res) => {
  res.json({
    msg: "Protected route accessed successfully 🔒",
    user: req.user,
  });
});

export default router;
