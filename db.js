const mysql = require("mysql2");

const pool = mysql.createPool({
  uri: process.env.MYSQL_URL,
  database: "railway"
});

module.exports = pool.promise();
