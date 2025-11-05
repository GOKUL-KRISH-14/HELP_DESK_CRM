// Import required modules
const express = require('express');
const router = express.Router();

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');

// Import user controller functions
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getTicketsByUser
} = require('../controllers/userController');


// ========================= GET ALL USERS ===========================
// @route   GET /api/users
// @desc    Retrieve all users (protected route)
router.get('/', protect, getAllUsers);


// ========================= GET SINGLE USER =========================
// @route   GET /api/users/:id
// @desc    Retrieve a single user by ID (protected route)
router.get('/:id', protect, getUserById);


// ========================= UPDATE USER ============================
// @route   PUT /api/users/:id
// @desc    Update user information by ID (protected route)
router.put('/:id', protect, updateUser);


// ========================= DELETE USER ============================
// @route   DELETE /api/users/:id
// @desc    Delete a user by ID (protected route)
router.delete('/:id', protect, deleteUser);


// ====================== GET TICKETS BY USER ========================
// @route   GET /api/users/:id/tickets
// @desc    Retrieve all tickets created by a specific user (protected route)
router.get('/:id/tickets', protect, getTicketsByUser);


// Export the router
module.exports = router;
