const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    srno: Number,
    question: String,
    option1: String,
    option2: String,
    option3: String,
    option4: String,
    answer: String
});

const quizSchema = new mongoose.Schema({
    q_id: { type: String, required: true, unique: true },
    q_name: { type: String, required: true },
    q_data: [questionSchema],
    quiz_date: { type: Date, default: Date.now }
 });

module.exports = mongoose.model("Quiz", quizSchema);
