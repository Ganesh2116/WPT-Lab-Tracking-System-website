const express = require('express');
const { enterMarks, getResultsByTest, getResultsByStudent, getAllResults } = require('../controllers/resultController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, enterMarks);
router.get('/test/:testId', auth, getResultsByTest);
router.get('/student/:studentId', auth, getResultsByStudent);
router.get('/', auth, getAllResults);

module.exports = router;