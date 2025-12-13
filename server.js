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
app.get("/api/debug-env", (req, res) => {
  res.json({
    MYSQL_URL_exists: !!process.env.MYSQL_URL,
    MYSQL_URL_preview: process.env.MYSQL_URL
      ? process.env.MYSQL_URL.substring(0, 30) + "..."
      : null,
  });
});

