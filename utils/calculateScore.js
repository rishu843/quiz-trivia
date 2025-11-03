export const calculateScore = (isCorrect, timeTaken) => {
  if (!isCorrect) return 0;
  const baseScore = 1000;
  const timeBonus = Math.max(0, 500 - timeTaken * 10);
  return baseScore + timeBonus;
};
