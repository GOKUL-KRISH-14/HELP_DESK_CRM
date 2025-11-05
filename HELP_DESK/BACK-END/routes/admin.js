// Import required modules
const express = require('express');
const router = express.Router();
const User = require('../models/User');


// GET ALL USERS
router.get('/users', async (req, res) => {
  try {
    // Fetch all users while excluding password field
    const users = await User.find().select('-password');

    // Send users as JSON response
    res.json(users);
  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
});


//  DELETE A USER 
router.delete('/users/:id', async (req, res) => {
  try {
    // Delete the user by ID
    await User.findByIdAndDelete(req.params.id);

    // Send confirmation response
    res.json({ message: 'User deleted' });
  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
});


//  UPDATE A USER 
router.put('/users/:id', async (req, res) => {
  try {
    // Extract updated fields from request body
    const { name, email } = req.body;

    // Find user by ID
    const user = await User.findById(req.params.id);

    // If user not found, return 404
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Update fields if provided
    user.name = name || user.name;
    user.email = email || user.email;

    // Save changes to the database
    await user.save();

    // Return updated user
    res.json(user);
  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: 'Server error' });
  }
});


// Export the router for use in the main app
module.exports = router;
