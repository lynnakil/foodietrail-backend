const express = require("express");
const cors = require("cors");

const coffeeshopRoutes = require("./routes/coffeeshopRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// IMPORTANT: connect coffeeshop routes
app.use("/api/coffeeshops", coffeeshopRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
