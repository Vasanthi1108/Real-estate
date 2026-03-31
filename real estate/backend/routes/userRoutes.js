const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");


// REGISTER
router.post("/register", async(req,res)=>{
  try {
    const {name,email,password} = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password,10);

    const user = new User({
      name,
      email,
      password:hashed
    });

    await user.save();
    res.json({message:"User registered"});
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already registered" });
    }
    res.status(500).json({ message: "Server error during registration" });
  }
});


// LOGIN
router.post("/login", async(req,res)=>{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({message:"User not found"});
}

const valid = await bcrypt.compare(password,user.password);

if(!valid){
return res.status(400).json({message:"Invalid password"});
}

res.json({
message:"Login successful",
user
});

});

module.exports = router;