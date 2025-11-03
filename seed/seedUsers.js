import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/userModel.js";

dotenv.config();
await connectDB();

const users = [
  {
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
  {
    username: "ram",
    email: "ram@example.com",
    password: "ram123",
  },
  {
    username: "hanuman",
    email: "hanuman@example.com",
    password: "hanuman123",
  },
];

const seedUsers = async () => {
  try {
    await User.deleteMany();
    const createdUsers = await User.insertMany(users);
    console.log("✅ Users seeded:", createdUsers.length);
    process.exit();
  } catch (err) {
    console.error("❌ User seeding failed:", err);
    process.exit(1);
  }
};

seedUsers();
