// Import required modules and dependencies
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// REGISTER USER 
exports.registerUser = async (req, res) => {
  // Extract data from request body
  const { name, email, password } = req.body;

  // Check if all required fields are provided
  if (!name || !email || !password)
    return res.status(400).json({ message: 'Please provide all fields' });

  try {
    // Check if a user with the given email already exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    // Generate salt and hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user instance with hashed password
    user = new User({ name, email, password: hashedPassword });
    await user.save();

    // Generate JWT token for authentication
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' } // Token expires in 1 day
    );

    // Send success response with token and user info
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    // Handle any server errors
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


// LOGIN USER 
exports.loginUser = async (req, res) => {
  // Extract login credentials from request body
  const { email, password } = req.body;

  // Validate that both fields are provided
  if (!email || !password)
    return res.status(400).json({ message: 'Please provide email and password' });

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    // Compare provided password with stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Generate JWT token upon successful login
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' } // Token expires in 1 day
    );

    // Send response with token and user details
    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    // Handle server errors
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


// GET CURRENT USER
exports.getMe = async (req, res) => {
  try {
    // The authenticated user is attached to the request object by middleware
    const user = req.user;

    // Send the user details as a response
    res.status(200).json(user);
  } catch (error) {
    // Handle any server errors
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
