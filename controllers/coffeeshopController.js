// controllers/coffeeshopController.js
const coffeeshopModel = require('../models/coffeeshopModel');

exports.getAllCoffeeShops = async (req, res) => {
  try {
    const [rows] = await coffeeshopModel.getAll();
    res.json(rows);
  } catch (err) {
    console.error("COFFEESHOPS SQL ERROR:", err);
    res.status(500).json({
      error: err.message,
      code: err.code,
      sqlState: err.sqlState
    });
  }
};
