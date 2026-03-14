const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const { sendMessage } = require('../controllers/chatController');

router.post('/', isAuthenticated, sendMessage);

module.exports = router;
