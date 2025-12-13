const menuModel = require("../models/menuModel");

exports.getMenu = async (req, res) => {
  const { restaurantId, coffeeShopId } = req.query;

  try {
    let menu;

    if (restaurantId) {
      menu = await menuModel.getByRestaurant(restaurantId);
    } 
    else if (coffeeShopId) {
      menu = await menuModel.getByCoffeeShop(coffeeShopId);
    } 
    else {
      return res
        .status(400)
        .json({ error: "restaurantId or coffeeShopId required" });
    }

    res.json(menu);
  } catch (err) {
    console.error("MENU ERROR:", err);
    res.status(500).json({ error: "Failed to load menu" });
  }
};
