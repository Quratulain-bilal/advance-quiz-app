const pool = require('../config/db');

const bulkCreateQuestions = async (req, res) => {
  try {
    const { quiz_id, questions } = req.body;

    if (!quiz_id || !questions || !Array.isArray(questions)) {
      return res.status(400).json({ error: 'quiz_id and questions array required' });
    }

    const quizCheck = await pool.query(
      'SELECT id FROM quizzes WHERE id = $1 AND created_by = $2',
      [quiz_id, req.user.id]
    );

    if (quizCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Delete existing questions and insert new ones
    await pool.query('DELETE FROM questions WHERE quiz_id = $1', [quiz_id]);

    const created = [];
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const result = await pool.query(
        `INSERT INTO questions (quiz_id, type, question_text, options, correct_answer, points, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [quiz_id, q.type, q.question_text, JSON.stringify(q.options || null), q.correct_answer, q.points || 1, i]
      );
      created.push(result.rows[0]);
    }

    res.status(201).json(created);
  } catch (err) {
    console.error('Bulk create questions error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { bulkCreateQuestions };
