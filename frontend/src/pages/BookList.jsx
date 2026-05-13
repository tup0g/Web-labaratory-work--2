import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBooks, fetchAuthors, deleteBook } from "../api/api";

export default function BookList() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, title }
  const [deleteError, setDeleteError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [booksData, authorsData] = await Promise.all([
          fetchBooks(),
          fetchAuthors(),
        ]);
        if (cancelled) return;
        setBooks(booksData);
        // Перетворюємо масив авторів у об'єкт { id: author } для зручного доступу
        const authorsMap = {};
        authorsData.forEach((a) => (authorsMap[a.id] = a));
        setAuthors(authorsMap);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchData();
    return () => { cancelled = true; };
  }, []);

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [booksData, authorsData] = await Promise.all([
        fetchBooks(),
        fetchAuthors(),
      ]);
      setBooks(booksData);
      const authorsMap = {};
      authorsData.forEach((a) => (authorsMap[a.id] = a));
      setAuthors(authorsMap);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteBook(deleteTarget.id);
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      {/* ===== Page Header ===== */}
      <div className="page-header">
        <h1 className="page-title">
          Список <span>книг</span>
        </h1>
        <button
          id="btn-create-book"
          className="btn btn-primary"
          onClick={() => navigate("/books/new")}
        >
          ＋ Створити нову
        </button>
      </div>

      {/* ===== Loading ===== */}
      {loading && (
        <div className="loading-state">
          <div className="spinner" />
          Завантаження...
        </div>
      )}

      {/* ===== Fetch Error ===== */}
      {error && !loading && (
        <div className="error-box">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {/* ===== Table ===== */}
      {!loading && !error && (
        <>
          {books.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <p>Книг ще немає. Додайте першу!</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Назва</th>
                    <th>Рік</th>
                    <th>ID автора</th>
                    <th>Ім'я автора</th>
                    <th style={{ textAlign: "right" }}>Дії</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td>
                        <span className="badge">#{book.id}</span>
                      </td>
                      <td style={{ fontWeight: 500 }}>{book.title}</td>
                      <td style={{ color: "var(--text-secondary)" }}>
                        {book.year}
                      </td>
                      <td>
                        <span className="badge">{book.authorId}</span>
                      </td>
                      <td style={{ color: "var(--text-secondary)" }}>
                        {authors[book.authorId]?.name ?? "—"}
                      </td>
                      <td>
                        <div className="td-actions">
                          <button
                            id={`btn-edit-${book.id}`}
                            className="btn btn-secondary btn-sm"
                            onClick={() =>
                              navigate(`/books/${book.id}/edit`)
                            }
                          >
                            ✏️ Редагувати
                          </button>
                          <button
                            id={`btn-delete-${book.id}`}
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              setDeleteTarget({
                                id: book.id,
                                title: book.title,
                              })
                            }
                          >
                            🗑 Видалити
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* ===== Confirm Delete Modal ===== */}
      {deleteTarget && (
        <div
          className="modal-overlay"
          onClick={(e) =>
            e.target === e.currentTarget && setDeleteTarget(null)
          }
        >
          <div className="modal">
            <h3>Підтвердження видалення</h3>
            <p>
              Ви справді хочете видалити книгу{" "}
              <strong>«{deleteTarget.title}»</strong>? Цю дію неможливо
              скасувати.
            </p>
            {deleteError && (
              <div className="error-box" style={{ marginBottom: "1rem" }}>
                <span className="error-icon">⚠️</span>
                {deleteError}
              </div>
            )}
            <div className="modal-actions">
              <button
                id="btn-cancel-delete"
                className="btn btn-secondary"
                onClick={() => {
                  setDeleteTarget(null);
                  setDeleteError(null);
                }}
                disabled={deleting}
              >
                Скасувати
              </button>
              <button
                id="btn-confirm-delete"
                className="btn btn-danger"
                onClick={handleDeleteConfirm}
                disabled={deleting}
              >
                {deleting ? "Видалення..." : "Видалити"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
