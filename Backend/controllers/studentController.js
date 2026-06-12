const db = require('../config/db');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getStudents = async (req, res) => {
    try {
        let query = 'SELECT * FROM students';
        const params = [];
        if (req.query.search) {
            query += ' WHERE name LIKE ? OR branch LIKE ? OR roll_number LIKE ?';
            const search = `%${req.query.search}%`;
            params.push(search, search, search);
        }
        if (req.query.branch && req.query.branch !== 'all') {
            query += params.length ? ' AND branch = ?' : ' WHERE branch = ?';
            params.push(req.query.branch);
        }
        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.addStudent = async (req, res) => {
    const { name, roll_number, email, phone, branch } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO students (name, roll_number, email, phone, branch) VALUES (?, ?, ?, ?, ?)',
            [name, roll_number, email, phone, branch]
        );
        const studentId = result.insertId;
        const defaultPassword = roll_number;
        const hashedPassword = await bcrypt.hash(defaultPassword, 10);
        await User.create(email, hashedPassword, 'student', studentId);
        await db.query('INSERT INTO activity_logs (action, details) VALUES (?, ?)', ['New student added', `${name} (${roll_number})`]);
        res.json({ id: studentId, message: 'Student added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, roll_number, email, phone, branch } = req.body;
    try {
        await db.query(
            'UPDATE students SET name=?, roll_number=?, email=?, phone=?, branch=? WHERE id=?',
            [name, roll_number, email, phone, branch, id]
        );
        res.json({ message: 'Student updated' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.deleteStudent = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM students WHERE id=?', [id]);
        res.json({ message: 'Student deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getBranches = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT DISTINCT branch FROM students WHERE branch IS NOT NULL');
        res.json(rows.map(r => r.branch));
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};