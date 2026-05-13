/**
 * API module — централізований шар для HTTP-запитів до бекенду.
 * Всі запити формуються відносно BASE_URL.
 */

const BASE_URL = "http://localhost:3001/api";

/** Допоміжна функція: виконує fetch і кидає помилку зі серверним текстом */
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Невідома помилка сервера");
  }
  return data;
}

// --- Authors ---
export const fetchAuthors = () => request("/authors");
export const fetchAuthorById = (id) => request(`/authors/${id}`);

// --- Books ---
export const fetchBooks = () => request("/books");
export const fetchBookById = (id) => request(`/books/${id}`);
export const createBook = (payload) =>
  request("/books", { method: "POST", body: JSON.stringify(payload) });
export const updateBook = (id, payload) =>
  request(`/books/${id}`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteBook = (id) =>
  request(`/books/${id}`, { method: "DELETE" });
