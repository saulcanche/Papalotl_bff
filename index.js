require("dotenv").config();

const express = require("express");   // <--- Asegura que es "require"
const app = express();                // <--- Esto crea la app

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(PORT, () => {
  console.log(`Server on http://localhost:${PORT}`);
});

