const User = require("../Models/userSchema");
const bcrypt = require("bcryptjs");   
const generateToken = require("../Utils/generateToken");


const registerUser = async (req, res) => {      //regester User Api
  try {
    const {name,email,password}=req.body;
    const existing=await User.findOne({email});   // Check if user already exists
    if(existing){
      return res.status(400).json({message: "user already exists"});
    }
    //hashed password
    const hashedPassword=await bcrypt.hash(password,10);
    //create new user
    const user=await User.create({
      name,email,password:hashedPassword
    });
    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,   
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const updateUser=async(req,res)=>{      //update any user detail
  try{
    const {id}=req.params;
    const {name,email,password}=req.body;
    //check if user exists
    let user=await User.findById(id);
    if(!user){
      return res.status(404).json({message:'user not found!'});
    }
    //if exists updated it name or email
    if(name){
      user.name=name;
    }
    if (email) {
      // check if email already taken
      const emailExists = await User.findOne({ email });
      if (emailExists && emailExists._id.toString() !== id) {
        return res.status(400).json({ message: "Email already in use" });
      }
      user.email = email;
    }
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }
    //save changes
    await user.save();
     res.status(200).json({
      message: "User updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        password: user.password, 
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  }catch(err){
      res.status(500).json({ message: "Server Error", error: err.message });
  }
} 

const loginUser=async(req,res)=>{   //login user 
  try{
    const { email, name, password } = req.body;
    // allow login via either email OR name
    const user = await User.findOne({ $or: [{ email }, { name }] });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  }catch(err){
      res.status(500).json({ message: "Server Error", error: err.message });
  }
}

//when user sucecssfully login  go to dashBoard get its data
const getDashboard = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized, no user found" });
  }
  res.json({
    message: `Welcome to Quizmify, ${req.user.name}`,
  });
};

const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password"); // exclude password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { registerUser,updateUser,loginUser,getDashboard,getUser};

