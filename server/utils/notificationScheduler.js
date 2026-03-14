const pool = require('../config/db');

async function checkDueReminders() {
  try {
    // Find quizzes due within the next 24 hours that haven't had reminders sent
    const quizzes = await pool.query(
      `SELECT q.id, q.title, q.due_date
       FROM quizzes q
       WHERE q.is_active = true
         AND q.due_date IS NOT NULL
         AND q.due_date > NOW()
         AND q.due_date <= NOW() + INTERVAL '24 hours'`
    );

    for (const quiz of quizzes.rows) {
      // Get all students who haven't been notified about this quiz's due date
      const students = await pool.query(
        `SELECT u.id FROM users u
         WHERE u.role = 'student'
           AND u.id NOT IN (
             SELECT n.user_id FROM notifications n
             WHERE n.quiz_id = $1 AND n.type = 'due_reminder'
           )`,
        [quiz.id]
      );

      for (const student of students.rows) {
        await pool.query(
          `INSERT INTO notifications (user_id, title, message, type, quiz_id)
           VALUES ($1, $2, $3, 'due_reminder', $4)`,
          [
            student.id,
            'Quiz Due Soon',
            `"${quiz.title}" is due ${new Date(quiz.due_date).toLocaleDateString()}. Don't forget to complete it!`,
            quiz.id,
          ]
        );
      }

      if (students.rows.length > 0) {
        console.log(`Sent due reminders for "${quiz.title}" to ${students.rows.length} students`);
      }
    }
  } catch (err) {
    console.error('Notification scheduler error:', err);
  }
}

function startScheduler() {
  // Run immediately on start
  checkDueReminders();
  // Then run every hour
  setInterval(checkDueReminders, 60 * 60 * 1000);
  console.log('Notification scheduler started');
}

module.exports = { startScheduler, checkDueReminders };
