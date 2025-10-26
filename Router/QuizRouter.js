const express = require("express");
const { createQuiz, getQuizzes, getQuizById } = require("../Controller/QuizController");

const router = express.Router();

router.post("/createQuiz", createQuiz);       // Create Quiz
router.get("/getQuizzes", getQuizzes);        // Get All Quizzes
router.get("/getQuizById/:id", getQuizById);    // Get Quiz by ID

module.exports = router;
