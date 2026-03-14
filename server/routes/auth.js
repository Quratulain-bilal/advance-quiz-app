const router = require('express').Router();
const passport = require('passport');
const { getMe, logout, adminLogin, updateProfile } = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: (process.env.CLIENT_URL || 'http://localhost:5173') + '/login?error=auth_failed',
  }),
  (req, res) => {
    res.redirect(process.env.CLIENT_URL || 'http://localhost:5173' + '/dashboard');
  }
);

router.get('/me', getMe);
router.post('/logout', logout);
router.post('/admin/login', adminLogin);
router.put('/profile', isAuthenticated, updateProfile);

module.exports = router;
