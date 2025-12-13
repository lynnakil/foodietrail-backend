const db = require("../db");

exports.getAll = async () => {
  const [rows] = await db.execute("SELECT * FROM coffeeshops");
  return rows;
};
