const Poll = require('../models/Poll');
const Response = require('../models/Response');
const User = require('../models/User');

// Create a new poll
exports.createPoll = async (req, res) => {
  try {
    const { question, options, timeLimit, createdBy } = req.body;
    
    const formattedOptions = options.map((opt, index) => ({
      id: `opt${index + 1}`,
      text: opt,
      votes: 0
    }));
    
    const poll = new Poll({
      question,
      options: formattedOptions,
      timeLimit: timeLimit || 60,
      createdBy
    });
    
    await poll.save();
    
    // Deactivate all other polls
    await Poll.updateMany(
      { _id: { $ne: poll._id } },
      { isActive: false }
    );
    
    res.status(201).json({
      success: true,
      data: poll
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get active poll
exports.getActivePoll = async (req, res) => {
  try {
    const poll = await Poll.findOne({ isActive: true });
    
    if (!poll) {
      return res.status(404).json({
        success: false,
        message: 'No active poll found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: poll
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Submit response to poll
exports.submitResponse = async (req, res) => {
  try {
    const { pollId, userId, selectedOption } = req.body;
    
    // Check if user already responded
    const existingResponse = await Response.findOne({ pollId, userId });
    if (existingResponse) {
      return res.status(400).json({
        success: false,
        message: 'You have already responded to this poll'
      });
    }
    
    // Check if poll is active
    const poll = await Poll.findById(pollId);
    if (!poll || !poll.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Poll is not active'
      });
    }
    
    // Create response
    const response = new Response({
      pollId,
      userId,
      selectedOption
    });
    
    await response.save();
    
    // Update poll option votes
    const optionIndex = poll.options.findIndex(opt => opt.id === selectedOption);
    if (optionIndex !== -1) {
      poll.options[optionIndex].votes += 1;
      await poll.save();
    }
    
    res.status(201).json({
      success: true,
      data: response
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get poll results
exports.getPollResults = async (req, res) => {
  try {
    const { pollId } = req.params;
    
    const poll = await Poll.findById(pollId);
    if (!poll) {
      return res.status(404).json({
        success: false,
        message: 'Poll not found'
      });
    }
    
    const responses = await Response.find({ pollId }).populate('userId', 'name');
    
    res.status(200).json({
      success: true,
      data: {
        poll,
        responses,
        totalResponses: responses.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// End active poll
exports.endPoll = async (req, res) => {
  try {
    const { pollId } = req.params;
    
    const poll = await Poll.findByIdAndUpdate(
      pollId,
      { isActive: false },
      { new: true }
    );
    
    if (!poll) {
      return res.status(404).json({
        success: false,
        message: 'Poll not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: poll
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};