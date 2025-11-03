import Leaderboard from "../models/leaderboardModel.js";
import User from "../models/userModel.js";

/**
 * @desc Get top 10 global players
 * @route GET /api/leaderboard/global
 * @access Public
 */
export const getGlobalLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Leaderboard.find()
      .sort({ totalScore: -1 })
      .limit(10)
      .populate("user", "username avatar email");

    if (!leaderboard.length) {
      return res.status(404).json({ success: false, message: "No leaderboard data found" });
    }

    res.status(200).json({
      success: true,
      message: "Global leaderboard fetched successfully",
      leaderboard,
    });
  } catch (error) {
    console.error("Global Leaderboard Error:", error);
    res.status(500).json({ success: false, message: "Server error fetching leaderboard" });
  }
};

/**
 * @desc Get top 10 players for a specific category
 * @route GET /api/leaderboard/category/:category
 * @access Public
 */
export const getCategoryLeaderboard = async (req, res) => {
  try {
    const { category } = req.params;

    const leaderboard = await Leaderboard.find({ category })
      .sort({ totalScore: -1 })
      .limit(10)
      .populate("user", "username avatar email");

    if (!leaderboard.length) {
      return res.status(404).json({
        success: false,
        message: `No leaderboard data found for category: ${category}`,
      });
    }

    res.status(200).json({
      success: true,
      message: `Leaderboard fetched successfully for category: ${category}`,
      leaderboard,
    });
  } catch (error) {
    console.error("Category Leaderboard Error:", error);
    res.status(500).json({ success: false, message: "Server error fetching leaderboard" });
  }
};
