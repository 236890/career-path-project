// client/app/controllers/authController.js
angular.module("careerApp")
.controller("AuthController", function($scope, $location, AuthService) {
  $scope.loginData = {};
  $scope.registerData = {};

  $scope.login = function() {
    AuthService.login($scope.loginData).then(function(res) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      $location.path("/dashboard");
    }).catch(err => alert(err.data.error));
  };

  $scope.register = function() {
    AuthService.register($scope.registerData).then(function() {
      alert("Registered successfully! Login now.");
      $location.path("/login");
    }).catch(err => alert(err.data.error));
  };
});
