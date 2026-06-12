const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// ================= LOGIN =================
exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        console.log("LOGIN REQUEST:", { username });

        const user = await User.findByUsername(username);

        console.log("USER FROM DB:", user);

        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        if (!user.password) {
            return res.status(500).json({ msg: 'User password missing in DB' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        console.log("PASSWORD MATCH:", isMatch);

        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                studentId: user.student_id
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                studentId: user.student_id
            }
        });

    } catch (err) {
        console.error("LOGIN ERROR:", err);
        res.status(500).json({ msg: 'Server error' });
    }
};


// ================= REGISTER (FIXED) =================
exports.register = async (req, res) => {
    const { username, password, role, studentId } = req.body;

    try {
        console.log("REGISTER REQUEST:", req.body);

        // check duplicate user
        const existingUser = await User.findByUsername(username);
        if (existingUser) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // validate password
        if (!password || password.length < 4) {
            return res.status(400).json({ msg: 'Password too short' });
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // FIX: clean studentId (IMPORTANT)
        const cleanStudentId =
            studentId === '' || studentId === undefined
                ? null
                : studentId;

        const userId = await User.create(
            username,
            hashedPassword,
            role || 'student',
            cleanStudentId
        );

        res.json({
            msg: 'User registered successfully',
            userId
        });

    } catch (err) {
        console.error("REGISTER ERROR:", err.sqlMessage || err.message);

        res.status(500).json({
            msg: err.sqlMessage || 'Server error'
        });
    }
};