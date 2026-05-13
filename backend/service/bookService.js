/**
 * Service layer for the Book entity.
 * Contains business logic and validation on top of the DAO layer.
 */

const bookDao = require("../dao/bookDao");
const authorDao = require("../dao/authorDao");

const bookService = {
  /** Отримати всі книги */
  getAllBooks() {
    return bookDao.findAll();
  },

  /** Отримати книгу за ID. Кидає помилку, якщо не знайдено */
  getBookById(id) {
    const book = bookDao.findById(Number(id));
    if (!book) {
      const err = new Error(`Книгу з id=${id} не знайдено`);
      err.status = 404;
      throw err;
    }
    return book;
  },

  /** Створити нову книгу з валідацією */
  createBook({ title, year, authorId }) {
    // --- Валідація ---
    if (!title || String(title).trim() === "") {
      const err = new Error("Помилка в опрацюванні запиту: назва книги є обов'язковою");
      err.status = 400;
      throw err;
    }

    const parsedYear = Number(year);
    if (!year || isNaN(parsedYear) || parsedYear < 0 || parsedYear > new Date().getFullYear()) {
      const err = new Error(
        `Помилка в опрацюванні запиту: рік видання некоректний (введіть число від 0 до ${new Date().getFullYear()})`
      );
      err.status = 400;
      throw err;
    }

    if (!authorId) {
      const err = new Error("Помилка в опрацюванні запиту: необхідно вказати автора");
      err.status = 400;
      throw err;
    }

    // --- Перевірка існування автора (бізнес-логіка) ---
    const author = authorDao.findById(Number(authorId));
    if (!author) {
      const err = new Error("Помилка в опрацюванні запиту: невідомий автор");
      err.status = 400;
      throw err;
    }

    return bookDao.create({ title: String(title).trim(), year: parsedYear, authorId: Number(authorId) });
  },

  /** Оновити книгу з валідацією */
  updateBook(id, { title, year, authorId }) {
    const existing = bookDao.findById(Number(id));
    if (!existing) {
      const err = new Error(`Книгу з id=${id} не знайдено`);
      err.status = 404;
      throw err;
    }

    // --- Валідація ---
    if (!title || String(title).trim() === "") {
      const err = new Error("Помилка в опрацюванні запиту: назва книги є обов'язковою");
      err.status = 400;
      throw err;
    }

    const parsedYear = Number(year);
    if (!year || isNaN(parsedYear) || parsedYear < 0 || parsedYear > new Date().getFullYear()) {
      const err = new Error(
        `Помилка в опрацюванні запиту: рік видання некоректний (введіть число від 0 до ${new Date().getFullYear()})`
      );
      err.status = 400;
      throw err;
    }

    if (!authorId) {
      const err = new Error("Помилка в опрацюванні запиту: необхідно вказати автора");
      err.status = 400;
      throw err;
    }

    // --- Перевірка існування автора (бізнес-логіка) ---
    const author = authorDao.findById(Number(authorId));
    if (!author) {
      const err = new Error("Помилка в опрацюванні запиту: невідомий автор");
      err.status = 400;
      throw err;
    }

    return bookDao.update(Number(id), { title: String(title).trim(), year: parsedYear, authorId: Number(authorId) });
  },

  /** Видалити книгу */
  deleteBook(id) {
    const deleted = bookDao.delete(Number(id));
    if (!deleted) {
      const err = new Error(`Книгу з id=${id} не знайдено`);
      err.status = 404;
      throw err;
    }
    return { message: "Книгу успішно видалено" };
  },
};

module.exports = bookService;
