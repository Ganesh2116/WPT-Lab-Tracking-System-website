// const express = require('express');
// const router = express.Router();

// const { login, register } = require('../controllers/authController');

// router.post('/login', login);
// router.post('/register', register);

// module.exports = router;

const express = require('express');
const router = express.Router();

const { login, register } = require('../controllers/authController');

console.log("AUTH ROUTES LOADED"); // 🔥 DEBUG

router.post('/login', login);
router.post('/register', register);

module.exports = router;