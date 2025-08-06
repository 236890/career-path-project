// server/models/QuizResult.js
const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  answers: [String],
  result: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("QuizResult", quizResultSchema);
