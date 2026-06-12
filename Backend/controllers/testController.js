const db = require('../config/db');

exports.getTests = async (req, res) => {
    try {
        let query = 'SELECT * FROM tests';
        const params = [];
        if (req.query.search) {
            query += ' WHERE name LIKE ? OR test_type LIKE ?';
            const search = `%${req.query.search}%`;
            params.push(search, search);
        }
        if (req.query.type && req.query.type !== 'all') {
            query += params.length ? ' AND test_type = ?' : ' WHERE test_type = ?';
            params.push(req.query.type);
        }
        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.addTest = async (req, res) => {
    const { name, test_type, date, total_marks } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tests (name, test_type, date, total_marks) VALUES (?, ?, ?, ?)',
            [name, test_type, date, total_marks]
        );
        await db.query('INSERT INTO activity_logs (action, details) VALUES (?, ?)', ['New test added', name]);
        res.json({ id: result.insertId, message: 'Test added' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.updateTest = async (req, res) => {
    const { id } = req.params;
    const { name, test_type, date, total_marks } = req.body;
    try {
        await db.query('UPDATE tests SET name=?, test_type=?, date=?, total_marks=? WHERE id=?', [name, test_type, date, total_marks, id]);
        res.json({ message: 'Test updated' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.deleteTest = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM tests WHERE id=?', [id]);
        res.json({ message: 'Test deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};