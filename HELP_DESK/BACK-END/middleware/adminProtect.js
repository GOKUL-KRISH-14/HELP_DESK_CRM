// Import required modules
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// ADMIN AUTH MIDDLEWARE 
const adminProtect = async (req, res, next) => {
  try {
    // Extract token from Authorization header (format: "Bearer <token>")
    const token = req.headers.authorization?.split(' ')[1];

    // If token is missing, user is not authorized
    if (!token)
      return res.status(401).json({ message: 'Not authorized' });

    // Verify and decode JWT token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user based on decoded token ID
    const user = await User.findById(decoded.id);

    // Check if the user exists and is an admin
    if (!user || user.role !== 'admin')
      return res.status(403).json({ message: 'Admin only' });

    // Attach the authenticated user to the request object
    req.user = user;

    // Proceed to the next middleware or route handler
    next();
  } catch (err) {
    // Handle token errors (expired, invalid, etc.)
    res.status(401).json({ message: 'Token failed' });
  }
};


// Export the middleware for use in routes
module.exports = { adminProtect };
