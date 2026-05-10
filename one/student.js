const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'college_db'
});

connection.connect((err) => {
  if (err) {
    console.error('Connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to college_db.');

  const sql = "SELECT * FROM students";

  connection.query(sql, (err, result) => {
    if (err) {
      console.error('Query error: ' + err.stack);
      return;
    }

    console.log('--- Student Records ---');
    console.log(result); 

    connection.end();
  });
});