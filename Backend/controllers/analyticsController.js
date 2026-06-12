// const db = require('../config/db');

// exports.getAverageMarks = async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             `SELECT t.id, t.name, AVG(r.marks_obtained) as avg_marks, t.total_marks 
//              FROM tests t 
//              LEFT JOIN results r ON t.id = r.test_id 
//              GROUP BY t.id`
//         );
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error');
//     }
// };

// exports.getTopPerformers = async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             `SELECT s.id, s.name, s.branch, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage 
//              FROM students s 
//              JOIN results r ON s.id = r.student_id 
//              JOIN tests t ON r.test_id = t.id 
//              GROUP BY s.id 
//              ORDER BY avg_percentage DESC 
//              LIMIT 5`
//         );
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error');
//     }
// };

// exports.getBranchComparison = async (req, res) => {
//     const { testId } = req.query;
//     try {
//         let query = `
//             SELECT s.branch, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage 
//             FROM results r 
//             JOIN students s ON r.student_id = s.id 
//             JOIN tests t ON r.test_id = t.id 
//         `;
//         const params = [];
//         if (testId) {
//             query += ' WHERE t.id = ?';
//             params.push(testId);
//         }
//         query += ' GROUP BY s.branch';
//         const [rows] = await db.query(query, params);
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error');
//     }
// };


const db = require('../config/db');

exports.getAverageMarks = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT t.id, t.name, AVG(r.marks_obtained) as avg_marks, t.total_marks 
             FROM tests t 
             LEFT JOIN results r ON t.id = r.test_id 
             GROUP BY t.id`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

// exports.getTopPerformers = async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             `SELECT s.id, s.name, s.branch, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage 
//              FROM students s 
//              JOIN results r ON s.id = r.student_id 
//              JOIN tests t ON r.test_id = t.id 
//              GROUP BY s.id 
//              ORDER BY avg_percentage DESC 
//              LIMIT 5`
//         );
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error');
//     }
// };

exports.getTopPerformers = async (req, res) => {
    try {
        const [rows] = await db.query(`
            WITH student_avg AS (
                SELECT s.id, s.name, s.branch, 
                       AVG(r.marks_obtained / t.total_marks * 100) AS avg_percentage
                FROM students s
                JOIN results r ON s.id = r.student_id
                JOIN tests t ON r.test_id = t.id
                GROUP BY s.id
            )
            SELECT id, name, branch, avg_percentage
            FROM student_avg
            WHERE avg_percentage = (SELECT MAX(avg_percentage) FROM student_avg)
            ORDER BY name;
        `);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

// NEW: Get branch-wise top performers
// exports.getTopPerformersByBranch = async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             `SELECT s.branch, s.id, s.name, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage,
//              ROW_NUMBER() OVER (PARTITION BY s.branch ORDER BY AVG(r.marks_obtained / t.total_marks * 100) DESC) as rank
//              FROM students s 
//              JOIN results r ON s.id = r.student_id 
//              JOIN tests t ON r.test_id = t.id 
//              GROUP BY s.branch, s.id
//              HAVING rank = 1`
//         );
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         // Fallback query for MySQL without ROW_NUMBER
//         try {
//             const [fallbackRows] = await db.query(
//                 `SELECT s.branch, s.id, s.name, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage
//                  FROM students s 
//                  JOIN results r ON s.id = r.student_id 
//                  JOIN tests t ON r.test_id = t.id 
//                  GROUP BY s.branch, s.id
//                  ORDER BY s.branch, avg_percentage DESC`
//             );
//             // Manual grouping by branch
//             const branchTop = {};
//             fallbackRows.forEach(row => {
//                 if (!branchTop[row.branch] || branchTop[row.branch].avg_percentage < row.avg_percentage) {
//                     branchTop[row.branch] = row;
//                 }
//             });
//             const result = Object.values(branchTop);
//             res.json(result);
//         } catch (err2) {
//             console.error(err2);
//             res.status(500).send('Server error');
//         }
//     }
// };


exports.getTopPerformersByBranch = async (req, res) => {
    try {
        // For each branch, find the student(s) with the highest average percentage
        const [rows] = await db.query(`
            SELECT s.branch, s.id, s.name, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage
            FROM students s
            JOIN results r ON s.id = r.student_id
            JOIN tests t ON r.test_id = t.id
            GROUP BY s.branch, s.id
            HAVING avg_percentage = (
                SELECT MAX(sub.avg2)
                FROM (
                    SELECT AVG(r2.marks_obtained / t2.total_marks * 100) as avg2
                    FROM results r2
                    JOIN students s2 ON r2.student_id = s2.id
                    JOIN tests t2 ON r2.test_id = t2.id
                    WHERE s2.branch = s.branch
                    GROUP BY s2.id
                ) AS sub
            )
        `);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

// NEW: Get branch-wise student counts
exports.getStudentCountsByBranch = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT branch, COUNT(*) as count 
             FROM students 
             WHERE branch IS NOT NULL 
             GROUP BY branch 
             ORDER BY count DESC`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

// // NEW: Get branch-wise average marks
// exports.getAverageMarksByBranch = async (req, res) => {
//     try {
//         const [rows] = await db.query(
//             `SELECT s.branch, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage
//              FROM students s 
//              JOIN results r ON s.id = r.student_id 
//              JOIN tests t ON r.test_id = t.id 
//              GROUP BY s.branch`
//         );
//         res.json(rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Server error');
//     }
// };

exports.getAverageMarksByBranch = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT s.branch, 
                    ROUND(COALESCE(AVG(r.marks_obtained / t.total_marks * 100), 0), 2) AS avg_percentage
             FROM students s 
             LEFT JOIN results r ON s.id = r.student_id 
             LEFT JOIN tests t ON r.test_id = t.id 
             GROUP BY s.branch`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getBranchComparison = async (req, res) => {
    const { testId } = req.query;
    try {
        let query = `
            SELECT s.branch, AVG(r.marks_obtained / t.total_marks * 100) as avg_percentage 
            FROM results r 
            JOIN students s ON r.student_id = s.id 
            JOIN tests t ON r.test_id = t.id 
        `;
        const params = [];
        if (testId) {
            query += ' WHERE t.id = ?';
            params.push(testId);
        }
        query += ' GROUP BY s.branch';
        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};