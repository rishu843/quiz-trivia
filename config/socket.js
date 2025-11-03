import { calculateScore } from "../utils/calculateScore.js";
import { randomizeQuestions } from "../utils/randomizeQuestions.js";
import { SOCKET_EVENTS } from "../utils/socketEvents.js";

/**
 * Registers all real-time socket events for multiplayer quiz/trivia gameplay
 * @param {Server} io - Socket.IO server instance
 */
const registerSocketEvents = (io) => {
  // Store connected players and active rooms in memory (for demo)
  const activeRooms = new Map(); // roomCode -> { players, quizData, scores }

  io.on("connection", (socket) => {
    console.log(` Player connected: ${socket.id}`);

    // ✅ Player joins a game room
    socket.on(SOCKET_EVENTS.JOIN_ROOM, ({ username, roomCode }) => {
      socket.join(roomCode);

      if (!activeRooms.has(roomCode)) {
        activeRooms.set(roomCode, { players: [], scores: {}, quizData: null });
      }

      const room = activeRooms.get(roomCode);
      room.players.push({ id: socket.id, username });
      room.scores[socket.id] = 0;

      io.to(roomCode).emit(SOCKET_EVENTS.PLAYER_JOINED, {
        players: room.players,
      });

      console.log(`👥 ${username} joined room: ${roomCode}`);
    });

    // ✅ Host starts the quiz
    socket.on(SOCKET_EVENTS.START_QUIZ, ({ roomCode, quiz }) => {
      const room = activeRooms.get(roomCode);
      if (!room) return;

      room.quizData = quiz;

      // Randomize question order per player
      room.players.forEach((player) => {
        const randomized = randomizeQuestions(quiz.questions);
        io.to(player.id).emit(SOCKET_EVENTS.QUIZ_STARTED, {
          questions: randomized,
          message: "Quiz started!",
        });
      });

      console.log(` Quiz started in room ${roomCode}`);
    });

    // ✅ Player submits an answer
    socket.on(SOCKET_EVENTS.SUBMIT_ANSWER, ({ roomCode, questionId, answer, timeTaken }) => {
      const room = activeRooms.get(roomCode);
      if (!room) return;

      const question = room.quizData.questions.find((q) => q._id === questionId);
      const isCorrect = question.correctAnswer === answer;

      const score = calculateScore(isCorrect, timeTaken);
      room.scores[socket.id] = (room.scores[socket.id] || 0) + score;

      io.to(roomCode).emit(SOCKET_EVENTS.SCORE_UPDATE, {
        playerId: socket.id,
        score: room.scores[socket.id],
      });
    });

    // ✅ Player disconnects
    socket.on("disconnect", () => {
      console.log(` Player disconnected: ${socket.id}`);
      for (const [roomCode, room] of activeRooms.entries()) {
        room.players = room.players.filter((p) => p.id !== socket.id);
        delete room.scores[socket.id];
        io.to(roomCode).emit(SOCKET_EVENTS.PLAYER_LEFT, { players: room.players });
      }
    });
  });
};

export default registerSocketEvents;
