const db = require("../db");

exports.getMenu = async (placeId, placeType) => {
  const [rows] = await db.query(
    "SELECT * FROM menus WHERE place_id = ? AND place_type = ?",
    [placeId, placeType]
  );
  return rows;
};
