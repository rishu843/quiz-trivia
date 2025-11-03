import express from "express";
import {
  getGlobalLeaderboard,
  getCategoryLeaderboard,
} from "../controllers/leaderboardController.js";

const router = express.Router();

/**
 * @route   GET /api/leaderboard/global
 * @desc    Get top global players
 * @access  Public
 */
router.get("/global", getGlobalLeaderboard);

/**
 * @route   GET /api/leaderboard/category/:category
 * @desc    Get top players by quiz category
 * @access  Public
 */
router.get("/category/:category", getCategoryLeaderboard);

export default router;
