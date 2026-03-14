function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Not authenticated' });
}

function isTeacher(req, res, next) {
  if (req.isAuthenticated() && (req.user.role === 'teacher' || req.user.role === 'admin')) {
    return next();
  }
  res.status(403).json({ error: 'Not authorized' });
}

module.exports = { isAuthenticated, isTeacher };
