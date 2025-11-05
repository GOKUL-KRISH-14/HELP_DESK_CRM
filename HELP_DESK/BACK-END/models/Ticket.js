// Import mongoose for schema and model creation
const mongoose = require('mongoose');


// TICKET SCHEMA DEFINITION
const ticketSchema = new mongoose.Schema(
  {
    // Reference to the user who created the ticket
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    // Short title or subject of the ticket
    title: String,

    // Detailed description of the issue or request
    description: String,

    // Priority level (e.g., Low, Medium, High)
    priority: String,

    // Current status of the ticket (default: Open)
    status: { type: String, default: 'Open' },

    // Message or response from the admin
    adminMessage: String
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true
  }
);


// Export the Ticket model based on the schema
module.exports = mongoose.model('Ticket', ticketSchema);
