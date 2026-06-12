const express = require('express');
const { getStudents, addStudent, updateStudent, deleteStudent, getBranches } = require('../controllers/studentController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getStudents);
router.post('/', auth, addStudent);
router.put('/:id', auth, updateStudent);
router.delete('/:id', auth, deleteStudent);
router.get('/branches', auth, getBranches);

module.exports = router;