const pool = require('../config/database');

/**
 * @route   POST /api/progress/:project_id
 * @desc    Mark project as completed
 * @access  Private
 */
exports.markProjectComplete = async (req, res) => {
  try {
    const { project_id } = req.params;
    const userId = req.user.id;

    // Check if project exists
    const projectCheck = await pool.query(
      'SELECT * FROM projects WHERE id = $1',
      [project_id]
    );

    if (projectCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Check if user has access to this project's difficulty
    const project = projectCheck.rows[0];
    const unlockCheck = await pool.query(
      'SELECT * FROM user_unlocks WHERE user_id = $1 AND difficulty = $2',
      [userId, project.difficulty]
    );

    if (unlockCheck.rows.length === 0 && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have access to this difficulty level'
      });
    }

    // Insert or update progress
    const result = await pool.query(
      `INSERT INTO user_progress (user_id, project_id, is_completed, completed_at)
       VALUES ($1, $2, TRUE, CURRENT_TIMESTAMP)
       ON CONFLICT (user_id, project_id)
       DO UPDATE SET is_completed = TRUE, completed_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, project_id]
    );

    res.json({
      success: true,
      message: 'Project marked as completed',
      progress: result.rows[0]
    });
  } catch (error) {
    console.error('Mark project complete error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating progress'
    });
  }
};

/**
 * @route   POST /api/progress/:project_id/incomplete
 * @desc    Mark project as incomplete
 * @access  Private
 */
exports.markProjectIncomplete = async (req, res) => {
  try {
    const { project_id } = req.params;
    const userId = req.user.id;

    const result = await pool.query(
      `UPDATE user_progress 
       SET is_completed = FALSE, completed_at = NULL
       WHERE user_id = $1 AND project_id = $2
       RETURNING *`,
      [userId, project_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found'
      });
    }

    res.json({
      success: true,
      message: 'Project marked as incomplete',
      progress: result.rows[0]
    });
  } catch (error) {
    console.error('Mark project incomplete error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating progress'
    });
  }
};

/**
 * @route   GET /api/progress/:user_id
 * @desc    Get user's progress
 * @access  Private
 */
exports.getUserProgress = async (req, res) => {
  try {
    const { user_id } = req.params;

    // Users can only view their own progress unless they're admin
    if (req.user.id !== user_id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Get completed projects
    const completedProjects = await pool.query(
      `SELECT up.*, p.name, p.difficulty, p.section
       FROM user_progress up
       JOIN projects p ON up.project_id = p.id
       WHERE up.user_id = $1 AND up.is_completed = TRUE
       ORDER BY up.completed_at DESC`,
      [user_id]
    );

    // Get total projects count
    const totalProjects = await pool.query(
      'SELECT COUNT(*) as total FROM projects WHERE hidden = FALSE'
    );

    // Get accessible projects for user
    const accessibleProjects = await pool.query(
      `SELECT COUNT(*) as total 
       FROM projects 
       WHERE difficulty IN (
         SELECT difficulty FROM user_unlocks WHERE user_id = $1
       ) AND hidden = FALSE`,
      [user_id]
    );

    const total = parseInt(totalProjects.rows[0].total);
    const accessible = parseInt(accessibleProjects.rows[0].total);
    const completed = completedProjects.rows.length;
    const progressPercent = accessible > 0 ? Math.round((completed / accessible) * 100) : 0;

    res.json({
      success: true,
      progress: {
        total_projects: total,
        accessible_projects: accessible,
        completed_projects: completed,
        progress_percent: progressPercent,
        completed_list: completedProjects.rows
      }
    });
  } catch (error) {
    console.error('Get user progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching progress'
    });
  }
};

/**
 * @route   GET /api/progress/me
 * @desc    Get current user's progress
 * @access  Private
 */
exports.getMyProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get completed projects
    const completedProjects = await pool.query(
      `SELECT up.*, p.name, p.difficulty, p.section
       FROM user_progress up
       JOIN projects p ON up.project_id = p.id
       WHERE up.user_id = $1 AND up.is_completed = TRUE
       ORDER BY up.completed_at DESC`,
      [userId]
    );

    // Get accessible projects for user
    const accessibleProjects = await pool.query(
      `SELECT COUNT(*) as total 
       FROM projects 
       WHERE difficulty IN (
         SELECT difficulty FROM user_unlocks WHERE user_id = $1
       ) AND hidden = FALSE`,
      [userId]
    );

    const accessible = parseInt(accessibleProjects.rows[0].total);
    const completed = completedProjects.rows.length;
    const progressPercent = accessible > 0 ? Math.round((completed / accessible) * 100) : 0;

    res.json({
      success: true,
      progress: {
        accessible_projects: accessible,
        completed_projects: completed,
        progress_percent: progressPercent,
        completed_list: completedProjects.rows
      }
    });
  } catch (error) {
    console.error('Get my progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching progress'
    });
  }
};
