const router = require('express').Router();
const { isTeacher } = require('../middleware/auth');
const { bulkCreateQuestions } = require('../controllers/questionController');

router.post('/bulk', isTeacher, bulkCreateQuestions);

module.exports = router;
