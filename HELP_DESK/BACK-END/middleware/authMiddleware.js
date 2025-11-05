// Import required modules
const jwt = require('jsonwebtoken');
const User = require('../models/User');


//  USER AUTH MIDDLEWAR
const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract the token from the header
      token = req.headers.authorization.split(' ')[1];

      // Verify and decode the JWT token using the secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by decoded token ID and exclude password field
      req.user = await User.findById(decoded.id).select('-password');

      // Continue to the next middleware or route
      next();
    } catch (err) {
      // Log any verification errors and respond with 401
      console.error(err);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If token is missing entirely
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};


// Export the middleware for use in routes
module.exports = { protect };
