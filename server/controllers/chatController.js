const OpenAI = require('openai');
const pool = require('../config/db');

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1',
});

const SUBJECTS = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Computer Science', 'General Knowledge'];

async function getStudentContext(userId) {
  const attempts = await pool.query(
    `SELECT qa.score, qa.total_points, qa.status, qa.completed_at,
            q.title as quiz_title, q.subject
     FROM quiz_attempts qa
     JOIN quizzes q ON qa.quiz_id = q.id
     WHERE qa.user_id = $1 AND qa.status = 'completed'
     ORDER BY qa.completed_at DESC
     LIMIT 20`,
    [userId]
  );

  const rows = attempts.rows;
  if (rows.length === 0) return 'This student has not completed any quizzes yet.';

  const totalScore = rows.reduce((s, r) => s + r.score, 0);
  const totalPoints = rows.reduce((s, r) => s + r.total_points, 0);
  const avg = totalPoints > 0 ? ((totalScore / totalPoints) * 100).toFixed(1) : 0;

  const subjectStats = {};
  for (const r of rows) {
    if (!subjectStats[r.subject]) subjectStats[r.subject] = { score: 0, total: 0, count: 0 };
    subjectStats[r.subject].score += r.score;
    subjectStats[r.subject].total += r.total_points;
    subjectStats[r.subject].count++;
  }

  let context = `Student has completed ${rows.length} quizzes. Overall average: ${avg}%.\n`;
  context += 'Subject breakdown:\n';
  for (const [subj, s] of Object.entries(subjectStats)) {
    const pct = s.total > 0 ? ((s.score / s.total) * 100).toFixed(1) : 0;
    context += `- ${subj}: ${s.count} quizzes, ${pct}% average\n`;
  }
  context += '\nRecent quizzes:\n';
  for (const r of rows.slice(0, 5)) {
    const pct = r.total_points > 0 ? ((r.score / r.total_points) * 100).toFixed(1) : 0;
    context += `- ${r.quiz_title} (${r.subject}): ${r.score}/${r.total_points} (${pct}%)\n`;
  }
  return context;
}

async function getTeacherContext(userId) {
  const quizzes = await pool.query(
    `SELECT q.id, q.title, q.subject, q.due_date,
            (SELECT COUNT(*) FROM quiz_attempts WHERE quiz_id = q.id AND status = 'completed') as attempt_count,
            (SELECT COALESCE(AVG(score::float / NULLIF(total_points, 0) * 100), 0) FROM quiz_attempts WHERE quiz_id = q.id AND status = 'completed') as avg_score
     FROM quizzes q
     WHERE q.created_by = $1 AND q.is_active = true
     ORDER BY q.created_at DESC
     LIMIT 20`,
    [userId]
  );

  const students = await pool.query(
    `SELECT u.name, COUNT(qa.id) as quiz_count,
            COALESCE(AVG(qa.score::float / NULLIF(qa.total_points, 0) * 100), 0) as avg_score
     FROM users u
     JOIN quiz_attempts qa ON qa.user_id = u.id
     JOIN quizzes q ON qa.quiz_id = q.id
     WHERE q.created_by = $1 AND qa.status = 'completed'
     GROUP BY u.id, u.name
     ORDER BY avg_score DESC
     LIMIT 20`,
    [userId]
  );

  let context = `Teacher has ${quizzes.rows.length} active quizzes.\n\nQuiz stats:\n`;
  for (const q of quizzes.rows) {
    context += `- "${q.title}" (${q.subject}): ${q.attempt_count} completions, ${parseFloat(q.avg_score).toFixed(1)}% avg\n`;
  }
  context += `\nStudent performance (${students.rows.length} students):\n`;
  for (const s of students.rows) {
    context += `- ${s.name}: ${s.quiz_count} quizzes, ${parseFloat(s.avg_score).toFixed(1)}% avg\n`;
  }
  return context;
}

async function createQuizFromAI(aiResponse, teacherId) {
  try {
    // Try ```json ... ``` first, then raw JSON object
    let jsonStr;
    const jsonMatch = aiResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    } else {
      const rawMatch = aiResponse.match(/\{[\s\S]*"questions"\s*:\s*\[[\s\S]*\]\s*\}/);
      if (!rawMatch) return null;
      jsonStr = rawMatch[0];
    }

    const quizData = JSON.parse(jsonStr);
    if (!quizData.title || !quizData.subject || !quizData.questions || !Array.isArray(quizData.questions)) return null;

    // Validate subject
    if (!SUBJECTS.includes(quizData.subject)) {
      quizData.subject = SUBJECTS.find(s => s.toLowerCase() === quizData.subject.toLowerCase()) || 'General Knowledge';
    }

    // Create quiz
    const quizResult = await pool.query(
      `INSERT INTO quizzes (title, subject, description, timer_type, time_limit, created_by, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [
        quizData.title,
        quizData.subject,
        quizData.description || '',
        quizData.timer_type || 'none',
        quizData.time_limit || 0,
        teacherId,
        quizData.due_date || null,
      ]
    );

    const quiz = quizResult.rows[0];

    // Create questions
    for (let i = 0; i < quizData.questions.length; i++) {
      const q = quizData.questions[i];
      await pool.query(
        `INSERT INTO questions (quiz_id, type, question_text, options, correct_answer, points, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          quiz.id,
          q.type || 'mcq',
          q.question_text,
          q.options ? JSON.stringify(q.options) : null,
          q.correct_answer,
          q.points || 1,
          i + 1,
        ]
      );
    }

    return { quiz, questionCount: quizData.questions.length };
  } catch (err) {
    console.error('Create quiz from AI error:', err);
    return null;
  }
}

const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const isTeacher = req.user.role === 'teacher' || req.user.role === 'admin';
    const context = isTeacher
      ? await getTeacherContext(req.user.id)
      : await getStudentContext(req.user.id);

    const teacherSystemPrompt = `You are an AI assistant for a teacher on a quiz platform. You have TWO abilities:

1. **Answer questions** about student performance, quiz stats, and teaching suggestions.
2. **Create quizzes** when the teacher asks you to make/create/generate a quiz.

When the teacher asks to CREATE a quiz, generate a complete quiz with questions and respond with ONLY a JSON block in this exact format (no extra text before or after the JSON):
\`\`\`json
{
  "title": "Quiz Title",
  "subject": "One of: ${SUBJECTS.join(', ')}",
  "description": "Short description",
  "timer_type": "none",
  "time_limit": 0,
  "questions": [
    {
      "type": "mcq",
      "question_text": "What is 2+2?",
      "options": ["1", "2", "3", "4"],
      "correct_answer": "4",
      "points": 1
    },
    {
      "type": "tf",
      "question_text": "The earth is flat.",
      "options": ["True", "False"],
      "correct_answer": "False",
      "points": 1
    },
    {
      "type": "short",
      "question_text": "What is the capital of France?",
      "options": null,
      "correct_answer": "Paris",
      "points": 1
    }
  ]
}
\`\`\`

Question types: "mcq" (multiple choice, 4 options), "tf" (true/false), "short" (short answer, no options).
Generate 5-10 good questions per quiz unless the teacher specifies a number.
Make questions educational, clear, and varying in difficulty.

Teacher's data:
${context}`;

    const studentSystemPrompt = `You are an AI study assistant for a student on a quiz platform. You can ONLY help with:
- Showing their quiz progress, scores, and averages
- Giving study tips based on their weak subjects
- Motivating and encouraging them

You MUST REFUSE any request that is NOT about their progress or study tips. If a student asks you to:
- Create quizzes, generate questions, give answers, solve problems, write essays, do homework, or anything unrelated to their progress
Politely say: "I can only help you with your quiz progress and study tips! Ask me about your scores, weak areas, or how to improve. 📚"

Be friendly, concise, and motivating. Always relate advice back to their actual quiz data.

Student's data:
${context}`;

    const systemPrompt = isTeacher ? teacherSystemPrompt : studentSystemPrompt;

    const completion = await client.chat.completions.create({
      model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      max_tokens: 2048,
      temperature: 0.7,
    });

    let reply = completion.choices[0].message.content;

    // If teacher and response contains quiz JSON, create it in DB
    if (isTeacher && (reply.includes('```json') || reply.includes('"questions"'))) {
      const result = await createQuizFromAI(reply, req.user.id);
      if (result) {
        reply = `✅ Quiz "${result.quiz.title}" created successfully with ${result.questionCount} questions!\n\nYou can find it in your quiz dashboard. Students can start taking it right away.`;
      }
    }

    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Failed to get AI response' });
  }
};

module.exports = { sendMessage };
