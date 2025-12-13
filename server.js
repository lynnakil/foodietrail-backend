const express = require("express");
const app = express();

app.get("/api/version", (req, res) => {
  res.json({
    ok: true,
    message: "Backend is alive",
    time: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
