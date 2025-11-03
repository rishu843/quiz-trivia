const activeUsers = new Map(); // userId -> socket/sessionId

export const preventMultiLogin = (req, res, next) => {
  const { user } = req;
  const sessionId = req.headers["x-session-id"];

  if (activeUsers.has(user._id) && activeUsers.get(user._id) !== sessionId) {
    return res.status(403).json({ message: "Multiple logins detected" });
  }
  activeUsers.set(user._id, sessionId);
  next();
};

export const checkLateAnswer = (timeLimit) => (req, res, next) => {
  const { answerTime } = req.body;
  if (answerTime > timeLimit) {
    req.late = true; // mark as late
  }
  next();
};
