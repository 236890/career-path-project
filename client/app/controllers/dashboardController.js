// client/app/controllers/dashboardController.js
angular.module("careerApp")
.controller("DashboardController", function($scope, $location) {
  $scope.name = localStorage.getItem("name");

  $scope.startQuiz = function() {
    $location.path("/quiz");  // We'll build this next
  };
});
