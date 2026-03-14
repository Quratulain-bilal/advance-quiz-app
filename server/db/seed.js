const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING`,
      ['Admin Teacher', 'admin@quiz.com', hashedPassword, 'teacher']
    );

    console.log('Seed completed: Default teacher account created');
    console.log('  Email: admin@quiz.com');
    console.log('  Password: admin123');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    await pool.end();
  }
}

seed();
