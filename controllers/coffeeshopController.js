exports.getAllCoffeeShops = async (req, res) => {
  res.json({
    FIXED: true,
    MESSAGE: "THIS IS THE REAL COFFEESHOPS CONTROLLER",
    TIME: new Date().toISOString()
  });
};
