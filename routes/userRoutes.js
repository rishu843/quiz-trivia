import express from "express";
import { getProfile, updateProfile } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route GET /api/users/profile
router.get("/profile", protect, getProfile);

// @route PUT /api/users/profile
router.put("/profile", protect, updateProfile);

export default router;
