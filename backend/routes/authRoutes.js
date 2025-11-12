const express = require('express');
const router = express.Router();
const { register, signup, login, getMe } = require('../controllers/authController');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (Admin only - can set role)
 * @access  Private/Admin
 */
router.post('/register', auth, isAdmin, register);

/**
 * @route   POST /api/auth/signup
 * @desc    Public user signup (anyone can create account)
 * @access  Public
 */
router.post('/signup', signup);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', login);

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged-in user
 * @access  Private
 */
router.get('/me', auth, getMe);

module.exports = router;