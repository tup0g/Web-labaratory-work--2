/**
 * DAO (Data Access Object) for the Book entity.
 * Encapsulates all direct access to the in-memory data store.
 */

let books = [
  { id: 1, title: "Кобзар", year: 1840, authorId: 1 },
  { id: 2, title: "Захар Беркут", year: 1883, authorId: 2 },
  { id: 3, title: "Лісова пісня", year: 1911, authorId: 3 },
  { id: 4, title: "Тіні забутих предків", year: 1911, authorId: 4 },
  { id: 5, title: "Катерина", year: 1838, authorId: 1 },
];

let nextId = books.length + 1;

const bookDao = {
  /** Повертає список усіх книг */
  findAll() {
    return [...books];
  },

  /** Шукає книгу за ідентифікатором */
  findById(id) {
    return books.find((b) => b.id === id) || null;
  },

  /** Повертає всі книги конкретного автора */
  findByAuthorId(authorId) {
    return books.filter((b) => b.authorId === authorId);
  },

  /** Створює нову книгу */
  create({ title, year, authorId }) {
    const book = { id: nextId++, title, year: Number(year), authorId: Number(authorId) };
    books.push(book);
    return book;
  },

  /** Оновлює існуючу книгу */
  update(id, { title, year, authorId }) {
    const idx = books.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    books[idx] = {
      ...books[idx],
      title,
      year: Number(year),
      authorId: Number(authorId),
    };
    return books[idx];
  },

  /** Видаляє книгу */
  delete(id) {
    const idx = books.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    books.splice(idx, 1);
    return true;
  },
};

module.exports = bookDao;
