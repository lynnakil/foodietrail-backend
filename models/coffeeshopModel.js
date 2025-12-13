// models/coffeeshopModel.js
const db = require('../db');

exports.getAll = async () => {
  const [dbName] = await db.query("SELECT DATABASE() AS db");
  const [tables] = await db.query("SHOW TABLES");
  return [ { database: dbName[0].db, tables } ];
};
