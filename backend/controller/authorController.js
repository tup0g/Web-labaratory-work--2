/**
 * Controller for the Author entity.
 * Handles HTTP requests, delegates to Service, returns JSON responses.
 */

const express = require("express");
const router = express.Router();
const authorService = require("../service/authorService");

// GET /api/authors — отримати всіх авторів
router.get("/", (req, res) => {
  try {
    const authors = authorService.getAllAuthors();
    res.json(authors);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// GET /api/authors/:id — отримати автора за ID
router.get("/:id", (req, res) => {
  try {
    const author = authorService.getAuthorById(req.params.id);
    res.json(author);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;
