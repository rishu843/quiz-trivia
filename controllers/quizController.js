import Quiz from "../models/quizModel.js";
import Question from "../models/questionModel.js";
// Optional (uncomment if using AI-generated questions later)
// import { generateAIQuestions } from "../services/aiQuestionService.js";

// ✅ Create a new quiz
export const createQuiz = async (req, res) => {
  try {
    const { title, description, category, difficulty, questions } = req.body;

    // Optional: Validate basic fields
    if (!title || !category || !difficulty) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // ✅ Create new quiz
    const quiz = await Quiz.create({
      title,
      description,
      category,
      difficulty,
      questions: questions || [],
      createdBy: req.user?._id || null, // add user if auth is implemented
    });

    res.status(201).json({
      success: true,
      message: "Quiz created successfully",
      quiz,
    });
  } catch (err) {
    console.error("Create Quiz Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Add a question to a quiz
export const addQuestion = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { text, options, correctAnswer } = req.body;

    if (!quizId || !text || !options || !correctAnswer) {
      return res
        .status(400)
        .json({ success: false, message: "Incomplete question data" });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ success: false, message: "Quiz not found" });
    }

    // ✅ Create question
    const question = await Question.create({ text, options, correctAnswer, quiz: quizId });

    // ✅ Link question to quiz
    quiz.questions.push(question._id);
    await quiz.save();

    res.status(201).json({
      success: true,
      message: "Question added successfully",
      question,
    });
  } catch (err) {
    console.error("Add Question Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get all quizzes (with populated questions)
export const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate("questions");
    res.status(200).json({ success: true, quizzes });
  } catch (err) {
    console.error("Get Quizzes Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
