// Import required modules
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// ADMIN AUTH MIDDLEWARE
const adminProtect = async (req, res, next) => {
  try {
    // Extract token from the Authorization header (format: "Bearer <token>")
    const token = req.headers.authorization?.split(' ')[1];

    // If no token is provided, deny access
    if (!token)
      return res.status(401).json({ message: 'Not authorized' });

    // Verify and decode the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user associated with the decoded token
    const user = await User.findById(decoded.id);

    // Check if user exists and has admin privileges
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access only' });
    }

    // Attach user object to the request for downstream use
    req.user = user;

    // Continue to the next middleware or route handler
    next();
  } catch (err) {
    // Log any errors and return unauthorized response
    console.error(err);
    res.status(401).json({ message: 'Not authorized' });
  }
};


// Export the middleware function
module.exports = { adminProtect };
