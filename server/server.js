// server/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/careerpath", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// ✅ Import routes
const userRoutes = require("./routes/userRoutes");
const quizRoutes = require("./routes/quizRoutes");

// ✅ Use routes
app.use("/api/users", userRoutes);
app.use("/api", quizRoutes); // Example: /api/quiz/start or /api/quiz/submit

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
