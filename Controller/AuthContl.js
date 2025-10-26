// Simple hardcoded admin login

const adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (email === "Admin123@gmail.com" && password === "123") {
    return res.json({ message: "Admin Login Successful" });
  } else {
    return res.status(401).json({ message: "Invalid Credentials" });
  }
};

module.exports = { adminLogin };
