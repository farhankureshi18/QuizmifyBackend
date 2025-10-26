const express = require('express');
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const userRoutes = require("./Router/userRoute");
const authRoutes = require("./Router/AuthRouter");
const quizRoutes = require("./Router/QuizRouter");
const certificateRoute = require("./Router/certificateRoute");

const connectDB = require("./dbconfig");

const app = express();
app.use(express.json());
app.use(cors());
connectDB();


// app.get("/", (req, res) => {
//   res.send("Hello World from Node.js!");
// });

// Routes
app.use("/users", userRoutes);
app.use("/admin", authRoutes);
app.use("/quiz", quizRoutes);

app.use("/certificate", certificateRoute);


const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
