const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const AssignRole = require("../models/assignRoleModel");

// GET Users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();

    const usersWithRoles = await Promise.all(
      users.map(async (user) => {
        const assignedRole = await AssignRole.findOne({
          user: user._id,
        }).populate("role", "name");

        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          gender: user.gender,
          role: assignedRole?.role?.name || null,
        };
      })
    );

    res.json(usersWithRoles);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching users",
    });
  }
};

// CREATE User
const createUser = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { name, email, password, phone, gender} = req.body;

    if (!name || !email || !password || !phone || !gender) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      gender,
    });

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// GET User By ID
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.json(user);
};

// UPDATE User
const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedUser);
};

// DELETE User
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  await user.deleteOne();

  res.json({
    message: "User deleted successfully",
  });
};



const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // Get User Role
    const assignedRole = await AssignRole.findOne({
      user: user._id,
    }).populate("role", "name");

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "3d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: assignedRole?.role?.name || null,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
};