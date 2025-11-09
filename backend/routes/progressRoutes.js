const express = require('express');
const router = express.Router();
const {
  markProjectComplete,
  markProjectIncomplete,
  getUserProgress,
  getMyProgress
} = require('../controllers/progressController');
const auth = require('../middleware/auth');

/**
 * @route   GET /api/progress/me
 * @desc    Get current user's progress
 * @access  Private
 */
router.get('/me', auth, getMyProgress);

/**
 * @route   POST /api/progress/:project_id
 * @desc    Mark project as completed
 * @access  Private
 */
router.post('/:project_id', auth, markProjectComplete);

/**
 * @route   POST /api/progress/:project_id/incomplete
 * @desc    Mark project as incomplete
 * @access  Private
 */
router.post('/:project_id/incomplete', auth, markProjectIncomplete);

/**
 * @route   GET /api/progress/:user_id
 * @desc    Get user's progress
 * @access  Private (own progress or admin)
 */
router.get('/:user_id', auth, getUserProgress);

module.exports = router;
