// client/app/app.js
angular.module("careerApp", ["ngRoute"])
.config(function($routeProvider, $locationProvider) {
  $routeProvider
    .when("/login", {
      templateUrl: "app/views/login.html",
      controller: "AuthController"
    })
    .when("/register", {
      templateUrl: "app/views/register.html",
      controller: "AuthController"
    })
    .when("/dashboard", {
      templateUrl: "app/views/dashboard.html",
      controller: "DashboardController"
    })
    .when("/quiz", {
      templateUrl: "app/views/quiz.html",
      controller: "QuizController"
    })
    .when("/result", {
      templateUrl: "app/views/result.html",
      controller: "ResultController"
    })
    .when("/career-info/:type", {
      templateUrl: "app/views/career-info.html",
      controller: "CareerInfoController"
    })
    .otherwise({ redirectTo: "/login" });
});
