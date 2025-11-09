const pool = require('../config/database');
const bcrypt = require('bcryptjs');

/**
 * @route   GET /api/users
 * @desc    Get all users
 * @access  Private/Admin
 */
exports.getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, role, created_at 
       FROM users 
       ORDER BY created_at DESC`
    );

    res.json({
      success: true,
      count: result.rows.length,
      users: result.rows
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users'
    });
  }
};

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID with unlocks
 * @access  Private/Admin
 */
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Get user details
    const userResult = await pool.query(
      'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
      [id]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get user's unlocked difficulties
    const unlocksResult = await pool.query(
      'SELECT difficulty, unlocked_at FROM user_unlocks WHERE user_id = $1',
      [id]
    );

    const user = userResult.rows[0];
    user.unlocked_difficulties = unlocksResult.rows;

    res.json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching user'
    });
  }
};

/**
 * @route   PUT /api/users/:id/role
 * @desc    Update user role
 * @access  Private/Admin
 */
exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    // Validate role
    if (!['admin', 'user'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role must be either "admin" or "user"'
      });
    }

    const result = await pool.query(
      'UPDATE users SET role = $1 WHERE id = $2 RETURNING id, name, email, role',
      [role, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating user role'
    });
  }
};

/**
 * @route   POST /api/users/:id/unlock
 * @desc    Unlock difficulty level for user
 * @access  Private/Admin
 */
exports.unlockDifficulty = async (req, res) => {
  try {
    const { id } = req.params;
    const { difficulty } = req.body;

    // Validate difficulty
    const validDifficulties = ['easy', 'intermediate', 'advanced'];
    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: 'Difficulty must be: easy, intermediate, or advanced'
      });
    }

    // Check if user exists
    const userCheck = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (userCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Insert unlock (ignore if already exists)
    const result = await pool.query(
      `INSERT INTO user_unlocks (user_id, difficulty)
       VALUES ($1, $2)
       ON CONFLICT (user_id, difficulty) DO NOTHING
       RETURNING *`,
      [id, difficulty]
    );

    res.json({
      success: true,
      message: `${difficulty} difficulty unlocked for user`,
      unlock: result.rows[0] || { user_id: id, difficulty, message: 'Already unlocked' }
    });
  } catch (error) {
    console.error('Unlock difficulty error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while unlocking difficulty'
    });
  }
};

/**
 * @route   DELETE /api/users/:id/unlock
 * @desc    Lock/remove difficulty level for user
 * @access  Private/Admin
 */
exports.lockDifficulty = async (req, res) => {
  try {
    const { id } = req.params;
    const { difficulty } = req.body;

    const result = await pool.query(
      'DELETE FROM user_unlocks WHERE user_id = $1 AND difficulty = $2 RETURNING *',
      [id, difficulty]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Unlock not found or already locked'
      });
    }

    res.json({
      success: true,
      message: `${difficulty} difficulty locked for user`,
      unlock: result.rows[0]
    });
  } catch (error) {
    console.error('Lock difficulty error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while locking difficulty'
    });
  }
};

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private/Admin
 */
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting self
    if (id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account'
      });
    }

    const result = await pool.query(
      'DELETE FROM users WHERE id = $1 RETURNING id, name, email',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting user'
    });
  }
};

/**
 * @route   PUT /api/users/:id
 * @desc    Update user details
 * @access  Private/Admin
 */
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    let updateFields = [];
    let values = [];
    let paramCount = 1;

    if (name) {
      updateFields.push(`name = $${paramCount}`);
      values.push(name);
      paramCount++;
    }

    if (email) {
      updateFields.push(`email = $${paramCount}`);
      values.push(email);
      paramCount++;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updateFields.push(`password = $${paramCount}`);
      values.push(hashedPassword);
      paramCount++;
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    values.push(id);

    const query = `
      UPDATE users 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING id, name, email, role
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User updated successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating user'
    });
  }
};
