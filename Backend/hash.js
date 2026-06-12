const bcrypt = require('bcryptjs');

async function generate() {
    const adminHash = await bcrypt.hash('admin123', 10);
    const studentHash = await bcrypt.hash('student123', 10);

    console.log("ADMIN HASH:", adminHash);
    console.log("STUDENT HASH:", studentHash);
}

generate();