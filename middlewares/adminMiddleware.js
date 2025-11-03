// Middleware to restrict routes to admin users only
export const adminOnly = (req, res, next) => {
  try {
    if (req.user && req.user.role === "admin") {
      return next();
    }
    return res.status(403).json({ message: "Access denied. Admins only." });
  } catch (error) {
    console.error("Admin middleware error:", error);
    res.status(500).json({ message: "Server error in admin check" });
  }
};
