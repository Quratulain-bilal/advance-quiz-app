const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const { getNotifications, getUnreadCount, markAsRead, markAllAsRead } = require('../controllers/notificationController');

router.get('/', isAuthenticated, getNotifications);
router.get('/unread-count', isAuthenticated, getUnreadCount);
router.put('/read-all', isAuthenticated, markAllAsRead);
router.put('/:id/read', isAuthenticated, markAsRead);

module.exports = router;
