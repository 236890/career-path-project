// client/app/controllers/quizController.js

angular.module("careerApp")
.controller("QuizController", function($scope, $location, $http) {
  $scope.quizQuestions = [
    {
      question: "What kind of work environment do you prefer?",
      options: [
        { text: "Structured, secure", value: "govt" },
        { text: "Fast-paced, tech-driven", value: "private" },
        { text: "Flexible, risk-taking", value: "business" }
      ]
    },
    {
      question: "What motivates you most?",
      options: [
        { text: "Job security & benefits", value: "govt" },
        { text: "High salary & growth", value: "private" },
        { text: "Freedom & innovation", value: "business" }
      ]
    },
    {
      question: "Your attitude towards risk?",
      options: [
        { text: "Avoid risk", value: "govt" },
        { text: "Calculated risk", value: "private" },
        { text: "Take bold risks", value: "business" }
      ]
    },
    {
      question: "Preferred work style?",
      options: [
        { text: "Policy and procedures", value: "govt" },
        { text: "Deadlines and targets", value: "private" },
        { text: "Self-driven and creative", value: "business" }
      ]
    },
    {
      question: "Long-term goal?",
      options: [
        { text: "Stable government job", value: "govt" },
        { text: "High-paying MNC role", value: "private" },
        { text: "Start your own company", value: "business" }
      ]
    }
  ];

  $scope.answers = [];

  $scope.submitQuiz = function () {
    const score = { govt: 0, private: 0, business: 0 };
    $scope.answers.forEach(ans => {
      if (ans) score[ans]++;
    });

    const recommended = Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b);
    localStorage.setItem("career_result", recommended);

    // ✅ Send result to backend server
    const token = localStorage.getItem("token");

    $http.post("http://localhost:5000/api/quiz-result", {
      answers: $scope.answers,
      result: recommended
    }, {
      headers: {
        Authorization: token
      }
    }).then(() => {
      $location.path("/result");
    }).catch(err => {
      console.error("Error saving quiz:", err);
      alert("Failed to save quiz result to server.");
    });
  };
});
