const pool = require('../config/db');

const getDashboard = async (req, res) => {
  try {
    const [quizCount, studentCount, attemptCount, recentAttempts] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM quizzes WHERE created_by = $1', [req.user.id]),
      pool.query("SELECT COUNT(*) FROM users WHERE role = 'student'"),
      pool.query(
        `SELECT COUNT(*) FROM quiz_attempts qa
         JOIN quizzes q ON qa.quiz_id = q.id
         WHERE q.created_by = $1 AND qa.status = 'completed'`,
        [req.user.id]
      ),
      pool.query(
        `SELECT qa.*, u.name as student_name, q.title as quiz_title
         FROM quiz_attempts qa
         JOIN users u ON qa.user_id = u.id
         JOIN quizzes q ON qa.quiz_id = q.id
         WHERE q.created_by = $1 AND qa.status IN ('completed', 'timed_out')
         ORDER BY qa.completed_at DESC LIMIT 10`,
        [req.user.id]
      ),
    ]);

    const avgScore = await pool.query(
      `SELECT COALESCE(ROUND(AVG(
         CASE WHEN qa.total_points > 0
           THEN (qa.score::decimal / qa.total_points) * 100
           ELSE 0 END
       ), 1), 0) as avg_percentage
       FROM quiz_attempts qa
       JOIN quizzes q ON qa.quiz_id = q.id
       WHERE q.created_by = $1 AND qa.status = 'completed'`,
      [req.user.id]
    );

    res.json({
      total_quizzes: parseInt(quizCount.rows[0].count),
      total_students: parseInt(studentCount.rows[0].count),
      total_attempts: parseInt(attemptCount.rows[0].count),
      avg_score: parseFloat(avgScore.rows[0].avg_percentage),
      recent_attempts: recentAttempts.rows,
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getStudents = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.avatar, u.created_at,
        (SELECT COUNT(*) FROM quiz_attempts WHERE user_id = u.id AND status = 'completed') as quizzes_taken,
        (SELECT COALESCE(ROUND(AVG(
          CASE WHEN total_points > 0 THEN (score::decimal / total_points) * 100 ELSE 0 END
        ), 1), 0) FROM quiz_attempts WHERE user_id = u.id AND status = 'completed') as avg_score
       FROM users u WHERE u.role = 'student'
       ORDER BY u.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get students error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getStudentResults = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await pool.query(
      'SELECT id, name, email, avatar FROM users WHERE id = $1',
      [id]
    );

    if (student.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const attempts = await pool.query(
      `SELECT qa.*, q.title as quiz_title, q.subject
       FROM quiz_attempts qa
       JOIN quizzes q ON qa.quiz_id = q.id
       WHERE qa.user_id = $1
       ORDER BY qa.started_at DESC`,
      [id]
    );

    res.json({
      student: student.rows[0],
      attempts: attempts.rows,
    });
  } catch (err) {
    console.error('Get student results error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const exportResults = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.name as student_name, u.email, q.title as quiz_title, q.subject,
              qa.score, qa.total_points,
              CASE WHEN qa.total_points > 0
                THEN ROUND((qa.score::decimal / qa.total_points) * 100, 1)
                ELSE 0 END as percentage,
              qa.completed_at
       FROM quiz_attempts qa
       JOIN users u ON qa.user_id = u.id
       JOIN quizzes q ON qa.quiz_id = q.id
       WHERE q.created_by = $1 AND qa.status = 'completed'
       ORDER BY qa.completed_at DESC`,
      [req.user.id]
    );

    const headers = ['Student Name', 'Email', 'Quiz Title', 'Subject', 'Score', 'Total Points', 'Percentage', 'Completed At'];
    const csvRows = [headers.join(',')];

    for (const row of result.rows) {
      csvRows.push([
        `"${(row.student_name || '').replace(/"/g, '""')}"`,
        `"${(row.email || '').replace(/"/g, '""')}"`,
        `"${(row.quiz_title || '').replace(/"/g, '""')}"`,
        `"${(row.subject || '').replace(/"/g, '""')}"`,
        row.score,
        row.total_points,
        row.percentage,
        `"${row.completed_at ? new Date(row.completed_at).toISOString() : ''}"`,
      ].join(','));
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="quiz_results.csv"');
    res.send(csvRows.join('\n'));
  } catch (err) {
    console.error('Export results error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getDashboard, getStudents, getStudentResults, exportResults };
