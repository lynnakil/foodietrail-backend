const mysql = require("mysql2");

const pool = mysql.createPool({
  uri: process.env.MYSQL_URL,
  waitForConnections: true,
  connectionLimit: 5,
});

pool.getConnection((err, conn) => {
  if (err) {
    console.error("❌ MYSQL CONNECTION FAILED:", err.message);
  } else {
    console.log("✅ MYSQL CONNECTED SUCCESSFULLY");
    conn.release();
  }
});

module.exports = pool.promise();
