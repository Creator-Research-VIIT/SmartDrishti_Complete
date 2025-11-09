const pool = require('../config/database');

/**
 * @route   GET /api/projects
 * @desc    Get all projects (filtered by user's unlocked difficulties)
 * @access  Private
 */
exports.getProjects = async (req, res) => {
  try {
    const { difficulty } = req.query;
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    let query;
    let params;

    if (isAdmin) {
      // Admin sees all projects
      if (difficulty) {
        query = `
          SELECT p.*, u.name as created_by_name
          FROM projects p
          LEFT JOIN users u ON p.created_by = u.id
          WHERE p.difficulty = $1
          ORDER BY p.section ASC, p.created_at DESC
        `;
        params = [difficulty];
      } else {
        query = `
          SELECT p.*, u.name as created_by_name
          FROM projects p
          LEFT JOIN users u ON p.created_by = u.id
          ORDER BY p.section ASC, p.created_at DESC
        `;
        params = [];
      }
    } else {
      // Users only see projects from unlocked difficulties
      if (difficulty) {
        query = `
          SELECT p.*, u.name as created_by_name
          FROM projects p
          LEFT JOIN users u ON p.created_by = u.id
          WHERE p.difficulty = $1 
            AND p.difficulty IN (
              SELECT difficulty FROM user_unlocks WHERE user_id = $2
            )
            AND p.hidden = FALSE
          ORDER BY p.section ASC, p.created_at DESC
        `;
        params = [difficulty, userId];
      } else {
        query = `
          SELECT p.*, u.name as created_by_name
          FROM projects p
          LEFT JOIN users u ON p.created_by = u.id
          WHERE p.difficulty IN (
            SELECT difficulty FROM user_unlocks WHERE user_id = $1
          )
          AND p.hidden = FALSE
          ORDER BY p.section ASC, p.created_at DESC
        `;
        params = [userId];
      }
    }

    const result = await pool.query(query, params);

    res.json({
      success: true,
      count: result.rows.length,
      projects: result.rows
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching projects'
    });
  }
};

/**
 * @route   GET /api/projects/:id
 * @desc    Get single project by ID
 * @access  Private
 */
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT p.*, u.name as created_by_name
       FROM projects p
       LEFT JOIN users u ON p.created_by = u.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      project: result.rows[0]
    });
  } catch (error) {
    console.error('Get project by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching project'
    });
  }
};

/**
 * @route   POST /api/projects
 * @desc    Create new project
 * @access  Private/Admin
 */
exports.createProject = async (req, res) => {
  try {
    const { name, description, difficulty, section, device_id, objectives, hidden } = req.body;

    // Validation
    if (!name || !description || !difficulty) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, description, and difficulty'
      });
    }

    // Validate difficulty
    const validDifficulties = ['easy', 'intermediate', 'advanced'];
    if (!validDifficulties.includes(difficulty.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Difficulty must be: easy, intermediate, or advanced'
      });
    }

    // Create project
    const result = await pool.query(
      `INSERT INTO projects (name, description, difficulty, section, device_id, objectives, hidden, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        name,
        description,
        difficulty.toLowerCase(),
        section || 1,
        device_id || null,
        objectives || [],
        hidden || false,
        req.user.id
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project: result.rows[0]
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating project'
    });
  }
};

/**
 * @route   PUT /api/projects/:id
 * @desc    Update project
 * @access  Private/Admin
 */
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, difficulty, section, device_id, objectives, hidden } = req.body;

    // Check if project exists
    const projectCheck = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    
    if (projectCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Validate difficulty if provided
    if (difficulty) {
      const validDifficulties = ['easy', 'intermediate', 'advanced'];
      if (!validDifficulties.includes(difficulty.toLowerCase())) {
        return res.status(400).json({
          success: false,
          message: 'Difficulty must be: easy, intermediate, or advanced'
        });
      }
    }

    // Update project
    const result = await pool.query(
      `UPDATE projects 
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           difficulty = COALESCE($3, difficulty),
           section = COALESCE($4, section),
           device_id = COALESCE($5, device_id),
           objectives = COALESCE($6, objectives),
           hidden = COALESCE($7, hidden)
       WHERE id = $8
       RETURNING *`,
      [name, description, difficulty?.toLowerCase(), section, device_id, objectives, hidden, id]
    );

    res.json({
      success: true,
      message: 'Project updated successfully',
      project: result.rows[0]
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating project'
    });
  }
};

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete project
 * @access  Private/Admin
 */
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM projects WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      message: 'Project deleted successfully',
      project: result.rows[0]
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting project'
    });
  }
};
