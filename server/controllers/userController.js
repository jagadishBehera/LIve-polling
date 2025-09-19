const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

// Create a new user (student or teacher)
exports.createUser = async (req, res) => {
  try {
    const { name, role } = req.body;
    
    // Generate a unique session ID
    const sessionId = uuidv4();
    
    const user = new User({
      name,
      sessionId,
      role: role || 'student'
    });
    
    await user.save();
    
    res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get user by session ID
exports.getUser = async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    const user = await User.findOne({ sessionId });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    
    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};