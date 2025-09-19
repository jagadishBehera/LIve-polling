const Poll = require('../models/Poll');
const Response = require('../models/Response');

const configureSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    // Join room for poll updates
    socket.on('join-poll', (pollId) => {
      socket.join(pollId);
      console.log(`Socket ${socket.id} joined poll ${pollId}`);
    });
    
    // Handle new response
    socket.on('new-response', async (data) => {
      try {
        const { pollId, userId, selectedOption } = data;
        
        // Check if user already responded
        const existingResponse = await Response.findOne({ pollId, userId });
        if (existingResponse) {
          socket.emit('response-error', 'You have already responded to this poll');
          return;
        }
        
        // Check if poll is active
        const poll = await Poll.findById(pollId);
        if (!poll || !poll.isActive) {
          socket.emit('response-error', 'Poll is not active');
          return;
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
        
        // Broadcast updated results to all clients in the poll room
        const updatedPoll = await Poll.findById(pollId);
        const responses = await Response.find({ pollId }).populate('userId', 'name');
        
        io.to(pollId).emit('poll-update', {
          poll: updatedPoll,
          responses,
          totalResponses: responses.length
        });
        
        socket.emit('response-success', 'Response recorded successfully');
      } catch (error) {
        socket.emit('response-error', error.message);
      }
    });
    
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = configureSocket;