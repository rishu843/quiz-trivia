import mongoose from "mongoose";

const gameRoomSchema = new mongoose.Schema(
  {
    roomCode: { type: String, required: true, unique: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" },
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    players: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        socketId: { type: String },
        score: { type: Number, default: 0 },
      },
    ],
    isActive: { type: Boolean, default: true },
    startedAt: { type: Date },
    endedAt: { type: Date },
  },
  { timestamps: true }
);

const GameRoom = mongoose.model("GameRoom", gameRoomSchema);
export default GameRoom;
