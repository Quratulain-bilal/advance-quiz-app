const router = require('express').Router();
const { isAuthenticated } = require('../middleware/auth');
const { startAttempt, submitAttempt, getAttemptHistory, getAttemptById } = require('../controllers/attemptController');

router.post('/start', isAuthenticated, startAttempt);
router.post('/:id/submit', isAuthenticated, submitAttempt);
router.get('/history', isAuthenticated, getAttemptHistory);
router.get('/:id', isAuthenticated, getAttemptById);

module.exports = router;
