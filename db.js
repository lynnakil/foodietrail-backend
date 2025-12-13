const mysql = require("mysql2");

// Railway provides MYSQL_URL automatically
// Example: mysql://user:password@host:port/database
const pool = mysql.createPool(process.env.MYSQL_URL);

// Export promise-based pool
module.exports = pool.promise();
