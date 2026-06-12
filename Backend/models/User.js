// const db = require('../config/db');

// const User = {
//     findByUsername: async (username) => {
//         const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
//         return rows[0];
//     },
//     create: async (username, hashedPassword, role, studentId = null) => {
//         const [result] = await db.query(
//             'INSERT INTO users (username, password, role, student_id) VALUES (?, ?, ?, ?)',
//             [username, hashedPassword, role, studentId]
//         );
//         return result.insertId;
//     }
// };
// const db = require('../config/db');

// const User = {
//     findByUsername: async (username) => {
//         const [rows] = await db.query(
//             'SELECT * FROM users WHERE username = ?',
//             [username]
//         );
//         return rows[0];
//     },

//     create: async (username, hashedPassword, role, studentId = null) => {
        
//         // ✅ FIX: convert empty string to NULL (VERY IMPORTANT)
//         const cleanStudentId =
//             studentId === '' || studentId === undefined
//                 ? null
//                 : studentId;

//         const [result] = await db.query(
//             'INSERT INTO users (username, password, role, student_id) VALUES (?, ?, ?, ?)',
//             [username, hashedPassword, role, cleanStudentId]
//         );

//         return result.insertId;
//     }
// };

// module.exports = User;
// module.exports = User;

const db = require('../config/db');

const User = {
    findByUsername: async (username) => {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        return rows[0];
    },

    create: async (username, hashedPassword, role, studentId = null) => {
        // clean empty value
        const cleanStudentId =
            studentId === '' || studentId === undefined
                ? null
                : studentId;

        const [result] = await db.query(
            'INSERT INTO users (username, password, role, student_id) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, role, cleanStudentId]
        );

        return result.insertId;
    }
};

module.exports = User;