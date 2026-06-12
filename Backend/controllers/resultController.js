const db = require('../config/db');

exports.enterMarks = async (req, res) => {
    const { student_id, test_id, marks_obtained, time_taken } = req.body;
    try {
        await db.query(
            'INSERT INTO results (student_id, test_id, marks_obtained, time_taken) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE marks_obtained=?, time_taken=?',
            [student_id, test_id, marks_obtained, time_taken, marks_obtained, time_taken]
        );
        const [student] = await db.query('SELECT name FROM students WHERE id=?', [student_id]);
        const [test] = await db.query('SELECT name FROM tests WHERE id=?', [test_id]);
        await db.query('INSERT INTO activity_logs (action, details) VALUES (?, ?)', ['Performance updated', `${student[0].name} in ${test[0].name}`]);
        res.json({ message: 'Marks entered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getResultsByTest = async (req, res) => {
    const { testId } = req.params;
    try {
        const [rows] = await db.query(
            `SELECT r.*, s.name as student_name, s.branch, t.name as test_name, t.total_marks 
             FROM results r 
             JOIN students s ON r.student_id = s.id 
             JOIN tests t ON r.test_id = t.id 
             WHERE r.test_id = ?`,
            [testId]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getResultsByStudent = async (req, res) => {
    const { studentId } = req.params;
    try {
        const [rows] = await db.query(
            `SELECT r.*, t.name as test_name, t.total_marks 
             FROM results r 
             JOIN tests t ON r.test_id = t.id 
             WHERE r.student_id = ?`,
            [studentId]
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getAllResults = async (req, res) => {
    try {
        let query = `
            SELECT r.*, s.name as student_name, s.branch, t.name as test_name, t.test_type, t.total_marks 
            FROM results r 
            JOIN students s ON r.student_id = s.id 
            JOIN tests t ON r.test_id = t.id
        `;
        const params = [];
        if (req.query.student_name) {
            query += ' WHERE s.name LIKE ?';
            params.push(`%${req.query.student_name}%`);
        }
        if (req.query.test_type) {
            query += params.length ? ' AND t.test_type = ?' : ' WHERE t.test_type = ?';
            params.push(req.query.test_type);
        }
        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};