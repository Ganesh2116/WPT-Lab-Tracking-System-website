const express = require('express');
const { getTests, addTest, updateTest, deleteTest } = require('../controllers/testController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getTests);
router.post('/', auth, addTest);
router.put('/:id', auth, updateTest);
router.delete('/:id', auth, deleteTest);

module.exports = router;