import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Quiz from "../models/quizModel.js";
import Question from "../models/questionModel.js";

dotenv.config();
await connectDB();

const seedQuizzes = async () => {
  try {
    await Quiz.deleteMany();
    await Question.deleteMany();

    const generalQuiz = await Quiz.create({
      title: "General Knowledge Quiz",
      description: "A fun test of general knowledge!",
      category: "General",
    });

    const questions = [
      {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        correctAnswer: "New Delhi",
        quiz: generalQuiz._id,
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        correctAnswer: "Mars",
        quiz: generalQuiz._id,
      },
      {
        question: "Who wrote the national anthem of India?",
        options: [
          "Rabindranath Tagore",
          "Bankim Chandra Chatterjee",
          "Mahatma Gandhi",
          "Subhas Chandra Bose",
        ],
        correctAnswer: "Rabindranath Tagore",
        quiz: generalQuiz._id,
      },
    ];

    const createdQuestions = await Question.insertMany(questions);
    generalQuiz.questions = createdQuestions.map((q) => q._id);
    await generalQuiz.save();

    console.log("✅ Quiz and Questions seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Quiz seeding failed:", err);
    process.exit(1);
  }
};

seedQuizzes();
