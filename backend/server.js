/**
 * Entry point for the Express server.
 * Connects all controllers and starts the HTTP server.
 */

const express = require("express");
const cors = require("cors");

const authorController = require("./controller/authorController");
const bookController = require("./controller/bookController");

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors()); // Дозволяємо запити з React dev-server
app.use(express.json()); // Парсинг JSON тіла запиту

// --- Маршрути ---
app.use("/api/authors", authorController);
app.use("/api/books", bookController);

// --- Глобальний обробник 404 ---
app.use((req, res) => {
  res.status(404).json({ error: "Маршрут не знайдено" });
});

// --- Глобальний обробник помилок ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || "Внутрішня помилка сервера" });
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущено: http://localhost:${PORT}`);
});
