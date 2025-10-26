const express = require("express");
const router = express.Router();
const { registerUser, updateUser, loginUser, getDashboard,getUser } = require("../Controller/userController");
const  protect  = require("../Middleware/authMiddleware");


router.post("/register", registerUser);     
router.put("/update/:id", protect, updateUser);
router.post("/login", loginUser);
router.get("/dashboard",protect, getDashboard);
router.get('/getUser/:id',getUser)

module.exports = router;
