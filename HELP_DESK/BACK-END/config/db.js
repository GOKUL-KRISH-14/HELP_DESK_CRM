// Import the mongoose library for MongoDB connection
const mongoose = require('mongoose');

// Load environment variables from the .env file
require('dotenv').config();

// Function to connect to the MongoDB database
const connectDB = async () => {
  try {
    // Attempt to connect using the MongoDB URI from environment variables
    await mongoose.connect(process.env.MONGO_URI);

    // Log a success message if the connection is successful
    console.log('MongoDB connected');
  } catch (err) {
    // Log an error message if the connection fails
    console.error('MongoDB connection failed:', err.message);

    // Exit the process with failure code (1)
    process.exit(1);
  }
};

// Export the connectDB function for use in other parts of the application
module.exports = connectDB;
