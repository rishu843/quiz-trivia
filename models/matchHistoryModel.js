import mongoose from "mongoose";

const matchHistorySchema = new mongoose.Schema(
  {
    roomCode: { type: String, required: true }, // reference to game room
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    players: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        score: { type: Number, required: true },
        correctAnswers: { type: Number, default: 0 },
        wrongAnswers: { type: Number, default: 0 },
        timeTaken: { type: Number, default: 0 }, // total seconds taken
      },
    ],
    winner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    startedAt: { type: Date },
    endedAt: { type: Date },
    duration: { type: Number }, // in seconds
  },
  { timestamps: true }
);

const MatchHistory = mongoose.model("MatchHistory", matchHistorySchema);
export default MatchHistory;
