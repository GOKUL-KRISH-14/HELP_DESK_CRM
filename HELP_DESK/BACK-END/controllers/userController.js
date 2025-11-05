// Import User and Ticket models
const User = require('../models/User');
const Ticket = require('../models/Ticket');


// GET ALL USERS 
exports.getAllUsers = async (req, res) => {
  try {
    // Fetch all users while excluding the password field
    const users = await User.find().select('-password');

    // Send the list of users
    res.status(200).json(users);
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};


// GET USER BY ID 
exports.getUserById = async (req, res) => {
  try {
    // Find user by ID and exclude password
    const user = await User.findById(req.params.id).select('-password');

    // If user not found, return 404
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Send the user data
    res.status(200).json(user);
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};


// UPDATE USER
exports.updateUser = async (req, res) => {
  try {
    // Update user info based on ID and return the updated document
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    // If user not found
    if (!updatedUser)
      return res.status(404).json({ message: 'User not found' });

    // Send updated user data
    res.status(200).json(updatedUser);
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};


// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    // Delete user by ID
    const user = await User.findByIdAndDelete(req.params.id);

    // If user not found
    if (!user)
      return res.status(404).json({ message: 'User not found' });

    // Send success message
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};


// GET TICKETS BY USER
exports.getTicketsByUser = async (req, res) => {
  try {
    // Find all tickets associated with a particular user
    const tickets = await Ticket.find({ userId: req.params.id });

    // Send the list of tickets
    res.status(200).json(tickets);
  } catch (error) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
};
