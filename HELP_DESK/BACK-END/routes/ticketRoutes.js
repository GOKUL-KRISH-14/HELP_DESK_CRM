// Import required modules
const express = require('express');
const router = express.Router();

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');

// Import ticket controller functions
const {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket
} = require('../controllers/ticketController');


// ========================= CREATE TICKET ===========================
// @route   POST /api/tickets
// @desc    Create a new ticket
router.post('/', createTicket);


// ========================= GET ALL TICKETS =========================
// @route   GET /api/tickets
// @desc    Retrieve all tickets (protected route)
router.get('/', protect, getAllTickets);


// ========================= GET SINGLE TICKET ======================
// @route   GET /api/tickets/:id
// @desc    Retrieve a ticket by ID (protected route)
router.get('/:id', protect, getTicketById);


// ========================= UPDATE TICKET ===========================
// @route   PUT /api/tickets/:id
// @desc    Update a ticket by ID (protected route)
router.put('/:id', protect, updateTicket);


// ========================= DELETE TICKET ===========================
// @route   DELETE /api/tickets/:id
// @desc    Delete a ticket by ID (protected route)
router.delete('/:id', protect, deleteTicket);


// Export the router
module.exports = router;
