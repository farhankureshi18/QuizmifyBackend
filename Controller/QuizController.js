const Quiz = require("../Models/QuizSchema");

// Create Quiz
const createQuiz = async (req, res) => {
  try {
    const { q_id, q_name, q_data, quiz_date } = req.body;

    const quizExists = await Quiz.findOne({ q_id });
    if (quizExists) return res.status(400).json({ message: "Quiz already exists" });

    const quiz = await Quiz.create({ q_id, q_name, q_data, quiz_date });
    res.status(201).json({ message: "Quiz Created", quiz });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Quizzes
const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Quiz
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ q_id: req.params.id });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createQuiz, getQuizzes, getQuizById };
