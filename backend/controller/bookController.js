/**
 * Controller for the Book entity.
 * Handles HTTP requests, delegates to Service, returns JSON responses.
 */

const express = require("express");
const router = express.Router();
const bookService = require("../service/bookService");

// GET /api/books — отримати всі книги
router.get("/", (req, res) => {
  try {
    const books = bookService.getAllBooks();
    res.json(books);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// GET /api/books/:id — отримати книгу за ID
router.get("/:id", (req, res) => {
  try {
    const book = bookService.getBookById(req.params.id);
    res.json(book);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// POST /api/books — створити нову книгу
router.post("/", (req, res) => {
  try {
    const book = bookService.createBook(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// PUT /api/books/:id — оновити книгу
router.put("/:id", (req, res) => {
  try {
    const book = bookService.updateBook(req.params.id, req.body);
    res.json(book);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

// DELETE /api/books/:id — видалити книгу
router.delete("/:id", (req, res) => {
  try {
    const result = bookService.deleteBook(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

module.exports = router;
