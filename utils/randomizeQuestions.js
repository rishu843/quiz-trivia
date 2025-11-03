export const randomizeQuestions = (questions) => {
  return [...questions].sort(() => Math.random() - 0.5);
};
