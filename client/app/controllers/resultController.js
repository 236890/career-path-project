// client/app/controllers/resultController.js
angular.module("careerApp")
.controller("ResultController", function($scope) {
  $scope.career = localStorage.getItem("career_result");
});
