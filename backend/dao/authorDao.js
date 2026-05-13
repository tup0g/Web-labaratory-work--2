/**
 * DAO (Data Access Object) for the Author entity.
 * Encapsulates all direct access to the in-memory data store.
 */

let authors = [
  {
    id: 1,
    name: "Тарас Шевченко",
    biography:
      "Великий український поет, художник і громадський діяч. Автор безсмертного «Кобзаря».",
  },
  {
    id: 2,
    name: "Іван Франко",
    biography:
      "Видатний український письменник, поет, публіцист і громадський діяч. Автор роману «Захар Беркут».",
  },
  {
    id: 3,
    name: "Леся Українка",
    biography:
      "Видатна українська поетеса, драматург і перекладач. Авторка драми-феєрії «Лісова пісня».",
  },
  {
    id: 4,
    name: "Михайло Коцюбинський",
    biography:
      "Видатний український прозаїк і громадський діяч. Автор повісті «Тіні забутих предків».",
  },
];

let nextId = authors.length + 1;

const authorDao = {
  /** Повертає список усіх авторів */
  findAll() {
    return [...authors];
  },

  /** Шукає автора за ідентифікатором */
  findById(id) {
    return authors.find((a) => a.id === id) || null;
  },

  /** Створює нового автора (зарезервовано для внутрішнього використання) */
  create({ name, biography }) {
    const author = { id: nextId++, name, biography };
    authors.push(author);
    return author;
  },

  /** Оновлює існуючого автора */
  update(id, { name, biography }) {
    const idx = authors.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    authors[idx] = { ...authors[idx], name, biography };
    return authors[idx];
  },

  /** Видаляє автора */
  delete(id) {
    const idx = authors.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    authors.splice(idx, 1);
    return true;
  },
};

module.exports = authorDao;
