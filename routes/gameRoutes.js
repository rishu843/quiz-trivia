import express from "express";
import {
  createRoom,
  joinRoom,
  endGame,
} from "../controllers/gameController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { preventMultiLogin } from "../middlewares/antiCheatMiddleware.js";

const router = express.Router();

// @route POST /api/games/create
router.post("/create", protect, createRoom);

// @route POST /api/games/join
router.post("/join", protect, preventMultiLogin, joinRoom);

// @route POST /api/games/end
router.post("/end", protect, endGame);

export default router;
