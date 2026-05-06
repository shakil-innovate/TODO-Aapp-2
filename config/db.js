const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
});

db.getConnection()
  .then(() => console.log("MySQL Connected Successfully"))
  .catch((err) => console.error("MySQL Connection Failed:", err.message));

module.exports = db;