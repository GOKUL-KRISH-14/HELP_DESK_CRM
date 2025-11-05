// Import required modules
const express = require('express');
const router = express.Router();

// Import controller functions
const { registerUser, loginUser, getMe } = require('../controllers/authController');

// Import authentication middleware
const { protect } = require('../middleware/authMiddleware');


// ======================= REGISTER USER ROUTE ========================
// @route   POST /api/auth/register
// @desc    Register a new user
router.post('/register', registerUser);


// ======================== LOGIN USER ROUTE =========================
// @route   POST /api/auth/login
// @desc    Authenticate user and get token
router.post('/login', loginUser);


// ====================== GET CURRENT USER ROUTE =====================
// @route   GET /api/auth/me
// @desc    Get currently logged-in user
// @access  Private (requires authentication)
router.get('/me', protect, getMe);


// Export the router
module.exports = router;
