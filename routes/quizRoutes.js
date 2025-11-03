import express from "express";
import {
  createQuiz,
  addQuestion,
  getQuizzes,
} from "../controllers/quizController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/quizzes
 * @desc    Create a new quiz (Admin only)
 * @access  Private/Admin
 */
router.post("/", protect, adminOnly, createQuiz);

/**
 * @route   POST /api/quizzes/:quizId/questions
 * @desc    Add a question to an existing quiz (Admin only)
 * @access  Private/Admin
 */
router.post("/:quizId/questions", protect, adminOnly, addQuestion);

/**
 * @route   GET /api/quizzes
 * @desc    Get all quizzes with questions
 * @access  Private (any logged-in user)
 */
router.get("/", protect, getQuizzes);

export default router;
