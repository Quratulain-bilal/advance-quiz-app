const router = require('express').Router();
const { isAuthenticated, isTeacher } = require('../middleware/auth');
const {
  getAllQuizzes, getQuizById, createQuiz, updateQuiz, deleteQuiz,
  getTeacherQuizzes, getTeacherQuizById
} = require('../controllers/quizController');

// Teacher routes (must come before :id routes)
router.get('/teacher', isTeacher, getTeacherQuizzes);
router.get('/teacher/:id', isTeacher, getTeacherQuizById);

// Student routes
router.get('/', isAuthenticated, getAllQuizzes);
router.get('/:id', isAuthenticated, getQuizById);

// Teacher CRUD
router.post('/', isTeacher, createQuiz);
router.put('/:id', isTeacher, updateQuiz);
router.delete('/:id', isTeacher, deleteQuiz);

module.exports = router;
