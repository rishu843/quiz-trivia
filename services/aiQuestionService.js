// services/aiQuestionService.js

// ✅ Dummy AI question generator (you can replace with OpenAI API later)
export const generateAIQuestions = async (topic, difficulty = "medium") => {
  try {
    // Simulate AI-generated questions
    const aiQuestions = [
      {
        question: `What is a key concept in ${topic}?`,
        options: ["Concept A", "Concept B", "Concept C", "Concept D"],
        correctAnswer: "Concept A",
        difficulty,
      },
      {
        question: `Who discovered something related to ${topic}?`,
        options: ["Person X", "Person Y", "Person Z", "Person W"],
        correctAnswer: "Person X",
        difficulty,
      },
    ];

    return aiQuestions;
  } catch (error) {
    console.error("AI Question Service Error:", error);
    throw new Error("Failed to generate AI questions");
  }
};
