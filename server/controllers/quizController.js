const pool = require('../config/db');

const getAllQuizzes = async (req, res) => {
  try {
    const { subject } = req.query;
    let query = `
      SELECT q.*, u.name as creator_name,
        (SELECT COUNT(*) FROM questions WHERE quiz_id = q.id) as question_count
      FROM quizzes q
      JOIN users u ON q.created_by = u.id
      WHERE q.is_active = true
    `;
    const params = [];

    if (subject) {
      params.push(subject);
      query += ` AND q.subject = $${params.length}`;
    }

    query += ' ORDER BY q.created_at DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error('Get quizzes error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    const quizResult = await pool.query(
      `SELECT q.*, u.name as creator_name FROM quizzes q
       JOIN users u ON q.created_by = u.id
       WHERE q.id = $1 AND q.is_active = true`,
      [id]
    );

    if (quizResult.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    const questionsResult = await pool.query(
      'SELECT id, type, question_text, options, points, sort_order FROM questions WHERE quiz_id = $1 ORDER BY sort_order',
      [id]
    );

    const quiz = quizResult.rows[0];
    quiz.questions = questionsResult.rows;
    quiz.question_count = questionsResult.rows.length;

    res.json(quiz);
  } catch (err) {
    console.error('Get quiz error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const createQuiz = async (req, res) => {
  try {
    const { title, subject, description, timer_type, time_limit, due_date } = req.body;
    const result = await pool.query(
      `INSERT INTO quizzes (title, subject, description, timer_type, time_limit, created_by, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [title, subject, description || '', timer_type || 'none', time_limit || 0, req.user.id, due_date || null]
    );
    // Notify all students about new quiz
    const quiz = result.rows[0];
    try {
      const students = await pool.query("SELECT id FROM users WHERE role = 'student'");
      for (const s of students.rows) {
        await pool.query(
          `INSERT INTO notifications (user_id, title, message, type, quiz_id)
           VALUES ($1, $2, $3, 'quiz_available', $4)`,
          [s.id, 'New Quiz Available', `"${quiz.title}" (${quiz.subject}) is now available. Take it now!`, quiz.id]
        );
      }
    } catch (notifErr) {
      console.error('Notification error:', notifErr);
    }

    res.status(201).json(quiz);
  } catch (err) {
    console.error('Create quiz error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const updateQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subject, description, timer_type, time_limit, is_active, due_date } = req.body;
    const result = await pool.query(
      `UPDATE quizzes SET title = $1, subject = $2, description = $3,
       timer_type = $4, time_limit = $5, is_active = $6, due_date = $7, updated_at = NOW()
       WHERE id = $8 AND created_by = $9
       RETURNING *`,
      [title, subject, description, timer_type, time_limit, is_active ?? true, due_date || null, id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update quiz error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE quizzes SET is_active = false, updated_at = NOW()
       WHERE id = $1 AND created_by = $2
       RETURNING *`,
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json({ message: 'Quiz deleted' });
  } catch (err) {
    console.error('Delete quiz error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getTeacherQuizzes = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT q.*,
        (SELECT COUNT(*) FROM questions WHERE quiz_id = q.id) as question_count,
        (SELECT COUNT(*) FROM quiz_attempts WHERE quiz_id = q.id AND status = 'completed') as attempt_count
       FROM quizzes q
       WHERE q.created_by = $1
       ORDER BY q.created_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get teacher quizzes error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getTeacherQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    const quizResult = await pool.query(
      'SELECT * FROM quizzes WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (quizResult.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    const questionsResult = await pool.query(
      'SELECT * FROM questions WHERE quiz_id = $1 ORDER BY sort_order',
      [id]
    );

    const quiz = quizResult.rows[0];
    quiz.questions = questionsResult.rows;

    res.json(quiz);
  } catch (err) {
    console.error('Get teacher quiz error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllQuizzes, getQuizById, createQuiz, updateQuiz, deleteQuiz, getTeacherQuizzes, getTeacherQuizById };
