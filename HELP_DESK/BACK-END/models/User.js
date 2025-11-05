// Import mongoose for defining schema and model
const mongoose = require('mongoose');


// USER SCHEMA DEFINITION 
const userSchema = new mongoose.Schema({
  // User's full name (required)
  name: { type: String, required: true },

  // User's email address (must be unique and required)
  email: { type: String, required: true, unique: true },

  // User's password (required and stored as hashed value)
  password: { type: String, required: true },

  // Role of the user — can be 'user' (default) or 'admin'
  role: { type: String, default: 'user' } // 'user' or 'admin'
});


// Export the User model based on the schema
module.exports = mongoose.model('User', userSchema);
