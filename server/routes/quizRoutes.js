// server/routes/quizRoutes.js
const express = require("express");
const router = express.Router();
const QuizResult = require("../models/QuizResult");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "yourSecretKey"; // Use your .env secret

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).send("Unauthorized");

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).send("Invalid token");
  }
};

router.post("/quiz-result", verifyToken, async (req, res) => {
  const { answers, result } = req.body;

  try {
    const quizResult = new QuizResult({
      userId: req.user.id,
      answers,
      result
    });

    await quizResult.save();
    res.status(201).json({ message: "Result saved" });
  } catch (err) {
    res.status(500).json({ error: "Error saving result" });
  }
});

module.exports = router;
