import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchAuthors,
  fetchBookById,
  createBook,
  updateBook,
} from "../api/api";

export default function BookForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // є id → режим редагування; немає → режим створення
  const isEdit = Boolean(id);

  // --- Стан форми ---
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [authorId, setAuthorId] = useState("");

  // --- Допоміжний стан ---
  const [authors, setAuthors] = useState([]);
  const [loadingAuthors, setLoadingAuthors] = useState(true);
  const [loadingBook, setLoadingBook] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  // --- Завантаження авторів ---
  useEffect(() => {
    fetchAuthors()
      .then((data) => {
        setAuthors(data);
        // Встановити першого автора за замовчуванням при створенні
        if (!isEdit && data.length > 0) {
          setAuthorId(String(data[0].id));
        }
      })
      .catch((err) => setServerError(err.message))
      .finally(() => setLoadingAuthors(false));
  }, [isEdit]);

  // --- Завантаження книги при редагуванні ---
  useEffect(() => {
    if (!isEdit) return;
    fetchBookById(id)
      .then((book) => {
        setTitle(book.title);
        setYear(String(book.year));
        setAuthorId(String(book.authorId));
      })
      .catch((err) => setServerError(err.message))
      .finally(() => setLoadingBook(false));
  }, [id, isEdit]);

  const selectedAuthor = authors.find((a) => String(a.id) === String(authorId));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    setSubmitting(true);
    try {
      const payload = { title, year, authorId };
      if (isEdit) {
        await updateBook(id, payload);
      } else {
        await createBook(payload);
      }
      navigate("/");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const isLoading = loadingAuthors || loadingBook;

  return (
    <>
      {/* ===== Page Header ===== */}
      <div className="page-header">
        <h1 className="page-title">
          {isEdit ? (
            <>
              Редагування <span>книги</span>
            </>
          ) : (
            <>
              Нова <span>книга</span>
            </>
          )}
        </h1>
        <button
          id="btn-back"
          className="btn btn-secondary"
          onClick={() => navigate("/")}
        >
          ← Назад до списку
        </button>
      </div>

      {/* ===== Loading ===== */}
      {isLoading && (
        <div className="loading-state">
          <div className="spinner" />
          Завантаження...
        </div>
      )}

      {/* ===== Form ===== */}
      {!isLoading && (
        <div className="form-card">
          {/* Серверна помилка */}
          {serverError && (
            <div className="error-box" id="form-error">
              <span className="error-icon">⚠️</span>
              {serverError}
            </div>
          )}

          <form id="book-form" onSubmit={handleSubmit} noValidate>
            {/* Назва */}
            <div className="form-group">
              <label htmlFor="field-title">
                Назва книги <span className="required">*</span>
              </label>
              <input
                id="field-title"
                type="text"
                className="form-control"
                placeholder="Введіть назву книги"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Рік видання */}
            <div className="form-group">
              <label htmlFor="field-year">
                Рік видання <span className="required">*</span>
              </label>
              <input
                id="field-year"
                type="number"
                className="form-control"
                placeholder={`наприклад, 1984`}
                value={year}
                min={0}
                max={new Date().getFullYear()}
                onChange={(e) => setYear(e.target.value)}
                required
              />
            </div>

            {/* Вибір автора (dropdown з повною інформацією) */}
            <div className="form-group">
              <label htmlFor="field-author">
                Автор <span className="required">*</span>
              </label>
              {authors.length === 0 ? (
                <div className="error-box">
                  <span className="error-icon">⚠️</span>
                  Не вдалося завантажити список авторів
                </div>
              ) : (
                <>
                  <select
                    id="field-author"
                    className="form-control"
                    value={authorId}
                    onChange={(e) => setAuthorId(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      — Оберіть автора —
                    </option>
                    {authors.map((author) => (
                      <option key={author.id} value={String(author.id)}>
                        [{author.id}] {author.name}
                      </option>
                    ))}
                  </select>

                  {/* Підказка з біографією обраного автора */}
                  {selectedAuthor && (
                    <p className="author-hint">
                      ℹ️ {selectedAuthor.biography}
                    </p>
                  )}
                </>
              )}
            </div>

            {/* Кнопки */}
            <div className="form-actions">
              <button
                id="btn-submit"
                type="submit"
                className="btn btn-primary"
                disabled={submitting || authors.length === 0}
              >
                {submitting
                  ? "Збереження..."
                  : isEdit
                  ? "💾 Зберегти зміни"
                  : "✅ Створити книгу"}
              </button>
              <button
                id="btn-cancel"
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/")}
                disabled={submitting}
              >
                Скасувати
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
