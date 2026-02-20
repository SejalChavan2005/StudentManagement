const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Sitaram@10',       // your MySQL password
  database: 'student_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL Connected!');
});

module.exports = db;
