const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');

/**
 * @route   GET /api/projects
 * @desc    Get all projects (filtered by user's unlocked difficulties)
 * @access  Private
 */
router.get('/', auth, getProjects);

/**
 * @route   GET /api/projects/:id
 * @desc    Get single project by ID
 * @access  Private
 */
router.get('/:id', auth, getProjectById);

/**
 * @route   POST /api/projects
 * @desc    Create new project
 * @access  Private/Admin
 */
router.post('/', auth, isAdmin, createProject);

/**
 * @route   PUT /api/projects/:id
 * @desc    Update project
 * @access  Private/Admin
 */
router.put('/:id', auth, isAdmin, updateProject);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete project
 * @access  Private/Admin
 */
router.delete('/:id', auth, isAdmin, deleteProject);

module.exports = router;
