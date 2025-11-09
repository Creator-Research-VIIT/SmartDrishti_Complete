const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  updateUserRole,
  unlockDifficulty,
  lockDifficulty,
  deleteUser,
  updateUser
} = require('../controllers/userController');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Private/Admin
 */
router.get('/', auth, isAdmin, getAllUsers);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private/Admin
 */
router.get('/:id', auth, isAdmin, getUserById);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user details
 * @access  Private/Admin
 */
router.put('/:id', auth, isAdmin, updateUser);

/**
 * @route   PUT /api/users/:id/role
 * @desc    Update user role
 * @access  Private/Admin
 */
router.put('/:id/role', auth, isAdmin, updateUserRole);

/**
 * @route   POST /api/users/:id/unlock
 * @desc    Unlock difficulty level for user
 * @access  Private/Admin
 */
router.post('/:id/unlock', auth, isAdmin, unlockDifficulty);

/**
 * @route   DELETE /api/users/:id/unlock
 * @desc    Lock/remove difficulty level for user
 * @access  Private/Admin
 */
router.delete('/:id/unlock', auth, isAdmin, lockDifficulty);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private/Admin
 */
router.delete('/:id', auth, isAdmin, deleteUser);

module.exports = router;
