const express = require("express");
const { adminLogin } = require("../Controller/AuthContl");

const router = express.Router();

router.post("/adlogin", adminLogin);

module.exports = router;
