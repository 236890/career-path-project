// client/app/services/authService.js
angular.module("careerApp")
.factory("AuthService", function($http) {
  const API = "http://localhost:5000/api/users";
  return {
    login: data => $http.post(`${API}/login`, data),
    register: data => $http.post(`${API}/register`, data)
  };
});
