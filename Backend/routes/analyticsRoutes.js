// const express = require('express');
// const { getAverageMarks, getTopPerformers, getBranchComparison } = require('../controllers/analyticsController');
// const auth = require('../middleware/auth');
// const router = express.Router();

// router.get('/average', auth, getAverageMarks);
// router.get('/top-performers', auth, getTopPerformers);
// router.get('/branch-comparison', auth, getBranchComparison);

// module.exports = router;

const express = require('express');
const { 
    getAverageMarks, 
    getTopPerformers, 
    getBranchComparison,
    getTopPerformersByBranch,
    getStudentCountsByBranch,
    getAverageMarksByBranch
} = require('../controllers/analyticsController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/average', auth, getAverageMarks);
router.get('/top-performers', auth, getTopPerformers);
router.get('/top-performers-by-branch', auth, getTopPerformersByBranch);
router.get('/student-counts-by-branch', auth, getStudentCountsByBranch);
router.get('/average-by-branch', auth, getAverageMarksByBranch);
router.get('/branch-comparison', auth, getBranchComparison);

module.exports = router;