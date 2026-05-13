/**
 * Service layer for the Author entity.
 * Contains business logic on top of the DAO layer.
 */

const authorDao = require("../dao/authorDao");

const authorService = {
  /** Отримати всіх авторів */
  getAllAuthors() {
    return authorDao.findAll();
  },

  /** Отримати автора за ID. Кидає помилку, якщо не знайдено */
  getAuthorById(id) {
    const author = authorDao.findById(Number(id));
    if (!author) {
      const err = new Error(`Автора з id=${id} не знайдено`);
      err.status = 404;
      throw err;
    }
    return author;
  },
};

module.exports = authorService;
