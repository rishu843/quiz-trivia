import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Leaderboard from "../models/leaderboardModel.js";
import User from "../models/userModel.js";

dotenv.config();
await connectDB();

const seedLeaderboard = async () => {
  try {
    await Leaderboard.deleteMany();

    const users = await User.find();
    if (users.length === 0) {
      console.log("❌ No users found. Run seedUsers.js first.");
      process.exit(1);
    }

    const leaderboardEntries = users.map((user, index) => ({
      user: user._id,
      totalScore: Math.floor(Math.random() * 1000),
      category: "General",
      rank: index + 1,
    }));

    await Leaderboard.insertMany(leaderboardEntries);
    console.log("✅ Leaderboard seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Leaderboard seeding failed:", err);
    process.exit(1);
  }
};

seedLeaderboard();
