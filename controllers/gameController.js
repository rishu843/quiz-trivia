import GameRoom from "../models/gameRoomModel.js";
import MatchHistory from "../models/matchHistoryModel.js";
import { generateRoomCode } from "../utils/generateRoomCode.js";

export const createRoom = async (req, res) => {
  const roomCode = generateRoomCode();
  const room = await GameRoom.create({
    host: req.user._id,
    quiz: req.body.quizId,
    roomCode,
    players: [req.user._id],
  });
  res.status(201).json({ success: true, room });
};

export const joinRoom = async (req, res) => {
  const { code } = req.body;
  const room = await GameRoom.findOne({ roomCode: code });
  if (!room) return res.status(404).json({ message: "Room not found" });

  room.players.push(req.user._id);
  await room.save();
  res.json({ success: true, room });
};

export const endGame = async (req, res) => {
  const { roomId, results } = req.body;
  const room = await GameRoom.findById(roomId);

  const match = await MatchHistory.create({
    roomCode: room.roomCode,
    quiz: room.quiz,
    players: results,
    winner: results.sort((a, b) => b.score - a.score)[0].user,
    startedAt: room.createdAt,
    endedAt: new Date(),
  });

  await GameRoom.findByIdAndDelete(roomId);
  res.json({ success: true, match });
};
