const router = require('express').Router();
const { isTeacher } = require('../middleware/auth');
const { getDashboard, getStudents, getStudentResults, exportResults } = require('../controllers/adminController');

router.get('/dashboard', isTeacher, getDashboard);
router.get('/export/results', isTeacher, exportResults);
router.get('/students', isTeacher, getStudents);
router.get('/students/:id/results', isTeacher, getStudentResults);

module.exports = router;
