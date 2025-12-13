const db = require("../db");

exports.getByRestaurant = async (restaurantId) => {
  const [rows] = await db.query(
    "SELECT * FROM menus WHERE restaurant_id = ?",
    [restaurantId]
  );
  return rows;
};

exports.getByCoffeeShop = async (coffeeShopId) => {
  const [rows] = await db.query(
    "SELECT * FROM menus WHERE coffeeshop_id = ?",
    [coffeeShopId]
  );
  return rows;
};
