// client/app/controllers/careerInfoController.js
angular.module("careerApp")
.controller("CareerInfoController", function($scope, $routeParams) {
  const type = $routeParams.type;

  const careerData = {
    govt: {
      title: "🏛️ Government Jobs",
      description: "Stable and secure jobs in public sector organizations.",
      skills: ["General Awareness", "Quantitative Aptitude", "Reasoning", "Time Management"],
      preparation: [
        "Prepare for exams like UPSC, SSC, IBPS, PSU tests",
        "Daily newspaper reading",
        "Mock tests and previous year papers"
      ],
      salary: "₹30,000 - ₹1,20,000/month",
      resources: [
        { name: "UPSC Portal", url: "https://www.upsc.gov.in/" },
        { name: "SSC Exams", url: "https://ssc.nic.in/" },
        { name: "Adda247", url: "https://www.adda247.com/" }
      ]
    },

    private: {
      title: "💼 Private Sector Jobs",
      description: "Corporate and startup roles in tech, marketing, finance, and more.",
      skills: ["Coding", "Communication", "Problem Solving", "Teamwork"],
      preparation: [
        "Build skills using platforms like LeetCode, GeeksforGeeks",
        "Internships and projects",
        "Soft skill training & mock interviews"
      ],
      salary: "₹3 LPA - ₹30+ LPA",
      resources: [
        { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/" },
        { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
        { name: "Internshala", url: "https://internshala.com/" }
      ]
    },

    business: {
      title: "🚀 Business / Entrepreneurship",
      description: "Start your own venture, freelance, or go into digital business.",
      skills: ["Creativity", "Risk-taking", "Digital Marketing", "Leadership"],
      preparation: [
        "Understand startup basics and funding",
        "Learn via YouTube, free courses",
        "Build MVPs and network with mentors"
      ],
      salary: "Unlimited (based on growth and success)",
      resources: [
        { name: "Startup India", url: "https://www.startupindia.gov.in/" },
        { name: "YouTube: Startup Stories", url: "https://www.youtube.com/@startupstories" },
        { name: "Digital Deepak", url: "https://digitaldeepak.com/" }
      ]
    }
  };

  $scope.info = careerData[type] || null;
});
