const User = require("../model/userModel");

const bcrypt = require("bcrypt");

//user register Controller

const register = async (req, res) => {
  try {
    const { fname, email, phone, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fname,
      email,
      phone,
      password: hashedPassword,
    });

    await newUser.save();
    res
      .status(201)
      .json({ message: "user Register Successfully.", createdUser: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

//user login controller
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const loginUser = await User.findOne({ email: username });

    if (!loginUser) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const checkPassword = await bcrypt.compare(password, loginUser.password);
 
    if (!checkPassword) {
      return res.status(400).json({ message: "Invalid Password" });
    }
    
    res.status(200).json({message:"User Login Successfully"})

  } catch (err) {
    res.status(500).json({ message: "server not fount" });
  }
};

module.exports = { register, login };
