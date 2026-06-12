const express = require('express');
const { getRecentActivities } = require('../controllers/activityController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getRecentActivities);

module.exports = router;