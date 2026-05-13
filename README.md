# 📚 Бібліотека — Лабораторна робота №2
> Вебзастосунок з CRUD операціями. Стек: React + Node.js/Express + in-memory DB.

---

## 🚀 Запуск проєкту

> ⚠️ На macOS порт 5000 зайнятий системним AirPlay. Бекенд використовує порт **3001**.

### 1. Бекенд

```bash
cd backend
npm install
node server.js
# Сервер: http://localhost:3001
```

### 2. Фронтенд (в окремому терміналі)

```bash
cd frontend
npm install
npm run dev
# Застосунок: http://localhost:5173
```

---

## 🏗 Структура проєкту

```
Lab 2 Web/
├── backend/
│   ├── server.js                   ← Точка входу Express
│   ├── package.json
│   ├── dao/
│   │   ├── authorDao.js            ← DAO: CRUD над масивом авторів
│   │   └── bookDao.js              ← DAO: CRUD над масивом книг
│   ├── service/
│   │   ├── authorService.js        ← Service: отримання авторів
│   │   └── bookService.js          ← Service: валідація + перевірка автора
│   └── controller/
│       ├── authorController.js     ← Controller: GET /api/authors
│       └── bookController.js       ← Controller: CRUD /api/books
└── frontend/
    ├── index.html
    └── src/
        ├── main.jsx                ← Точка входу React
        ├── App.jsx                 ← Router + Navbar
        ├── index.css               ← Дизайн-система (темна тема)
        ├── api/
        │   └── api.js              ← HTTP-клієнт (fetch)
        └── pages/
            ├── BookList.jsx        ← Сторінка списку книг
            └── BookForm.jsx        ← Сторінка створення/редагування
```

---

## 🔌 API Endpoints

| Метод  | URL                  | Дія                   |
|--------|---------------------|-----------------------|
| GET    | /api/authors        | Список усіх авторів   |
| GET    | /api/authors/:id    | Автор за ID           |
| GET    | /api/books          | Список усіх книг      |
| GET    | /api/books/:id      | Книга за ID           |
| POST   | /api/books          | Створити книгу        |
| PUT    | /api/books/:id      | Оновити книгу         |
| DELETE | /api/books/:id      | Видалити книгу        |

---

## 🧱 Архітектура (3 шари)

```
HTTP Request
     ↓
Controller  — обробляє req/res, делегує до Service
     ↓
Service     — бізнес-логіка: валідація, перевірка існування автора
     ↓
DAO         — прямий доступ до даних (in-memory масиви)
```

---

## 📦 Сутності

### Author (тільки читання через UI)
| Поле      | Тип    |
|-----------|--------|
| id        | number |
| name      | string |
| biography | string |

### Book (повний CRUD)
| Поле     | Тип    |
|----------|--------|
| id       | number |
| title    | string |
| year     | number |
| authorId | number |
