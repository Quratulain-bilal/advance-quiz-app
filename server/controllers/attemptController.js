const pool = require('../config/db');

const startAttempt = async (req, res) => {
  try {
    const { quiz_id } = req.body;

    // Check for existing in-progress attempt
    const existing = await pool.query(
      `SELECT * FROM quiz_attempts WHERE user_id = $1 AND quiz_id = $2 AND status = 'in_progress'`,
      [req.user.id, quiz_id]
    );

    if (existing.rows.length > 0) {
      return res.json(existing.rows[0]);
    }

    const quiz = await pool.query(
      'SELECT * FROM quizzes WHERE id = $1 AND is_active = true',
      [quiz_id]
    );

    if (quiz.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    const totalPoints = await pool.query(
      'SELECT COALESCE(SUM(points), 0) as total FROM questions WHERE quiz_id = $1',
      [quiz_id]
    );

    const result = await pool.query(
      `INSERT INTO quiz_attempts (user_id, quiz_id, total_points)
       VALUES ($1, $2, $3) RETURNING *`,
      [req.user.id, quiz_id, totalPoints.rows[0].total]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Start attempt error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const submitAttempt = async (req, res) => {
  try {
    const { id } = req.params;
    const { answers, timed_out } = req.body;

    const attempt = await pool.query(
      'SELECT * FROM quiz_attempts WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (attempt.rows.length === 0) {
      return res.status(404).json({ error: 'Attempt not found' });
    }

    if (attempt.rows[0].status !== 'in_progress') {
      return res.status(400).json({ error: 'Attempt already submitted' });
    }

    // Get questions with correct answers
    const questions = await pool.query(
      'SELECT id, correct_answer, points, type FROM questions WHERE quiz_id = $1',
      [attempt.rows[0].quiz_id]
    );

    const questionMap = {};
    questions.rows.forEach(q => { questionMap[q.id] = q; });

    let score = 0;

    // Grade and insert answers
    for (const answer of (answers || [])) {
      const question = questionMap[answer.question_id];
      if (!question) continue;

      let isCorrect = false;
      if (answer.selected_answer) {
        if (question.type === 'short') {
          isCorrect = answer.selected_answer.trim().toLowerCase() === question.correct_answer.trim().toLowerCase();
        } else {
          isCorrect = answer.selected_answer === question.correct_answer;
        }
      }

      if (isCorrect) score += question.points;

      await pool.query(
        `INSERT INTO answers (attempt_id, question_id, selected_answer, is_correct)
         VALUES ($1, $2, $3, $4)`,
        [id, answer.question_id, answer.selected_answer || '', isCorrect]
      );
    }

    // Update attempt
    const status = timed_out ? 'timed_out' : 'completed';
    const updated = await pool.query(
      `UPDATE quiz_attempts SET score = $1, status = $2, completed_at = NOW()
       WHERE id = $3 RETURNING *`,
      [score, status, id]
    );

    // Notify teacher that student completed their quiz
    try {
      const quizInfo = await pool.query(
        'SELECT q.title, q.created_by, u.name as student_name FROM quizzes q, users u WHERE q.id = $1 AND u.id = $2',
        [attempt.rows[0].quiz_id, req.user.id]
      );
      if (quizInfo.rows.length > 0) {
        const q = quizInfo.rows[0];
        const tp = updated.rows[0].total_points;
        const pct = tp > 0 ? Math.round((score / tp) * 100) : 0;
        await pool.query(
          `INSERT INTO notifications (user_id, title, message, type, quiz_id)
           VALUES ($1, $2, $3, 'quiz_graded', $4)`,
          [q.created_by, 'Quiz Completed', `${q.student_name} scored ${score}/${tp} (${pct}%) on "${q.title}"`, attempt.rows[0].quiz_id]
        );
      }
    } catch (notifErr) {
      console.error('Notification error:', notifErr);
    }

    res.json(updated.rows[0]);
  } catch (err) {
    console.error('Submit attempt error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getAttemptHistory = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT qa.*, q.title as quiz_title, q.subject
       FROM quiz_attempts qa
       JOIN quizzes q ON qa.quiz_id = q.id
       WHERE qa.user_id = $1
       ORDER BY qa.started_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

const getAttemptById = async (req, res) => {
  try {
    const { id } = req.params;
    const attempt = await pool.query(
      `SELECT qa.*, q.title as quiz_title, q.subject
       FROM quiz_attempts qa
       JOIN quizzes q ON qa.quiz_id = q.id
       WHERE qa.id = $1 AND qa.user_id = $2`,
      [id, req.user.id]
    );

    if (attempt.rows.length === 0) {
      return res.status(404).json({ error: 'Attempt not found' });
    }

    const answers = await pool.query(
      `SELECT a.*, qu.question_text, qu.type, qu.options, qu.correct_answer, qu.points
       FROM answers a
       JOIN questions qu ON a.question_id = qu.id
       WHERE a.attempt_id = $1
       ORDER BY qu.sort_order`,
      [id]
    );

    const result = attempt.rows[0];
    result.answers = answers.rows;

    res.json(result);
  } catch (err) {
    console.error('Get attempt error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { startAttempt, submitAttempt, getAttemptHistory, getAttemptById };
