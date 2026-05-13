import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import BookList from "./pages/BookList";
import BookForm from "./pages/BookForm";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        {/* ===== Navbar ===== */}
        <nav className="navbar">
          <div className="navbar-brand">
            <span className="brand-icon">📚</span>
            <span>
              Бібліо<span>тека</span>
            </span>
          </div>
          <div className="navbar-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active" : "")
              }
            >
              Книги
            </NavLink>
          </div>
        </nav>

        {/* ===== Routes ===== */}
        <main className="page">
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/books/new" element={<BookForm />} />
            <Route path="/books/:id/edit" element={<BookForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
