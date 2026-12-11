# 🌐 Портфолио веб-разработчика — Всеслав Шовкопляс | Developer Portfolio

[🇷🇺 Русский](#-русский) • [🇬🇧 English](#-english)

---

## 🇷🇺 Русский

Современный многостраничный сайт-портфолио веб-разработчика на чистом HTML5, CSS3 и модульном нативном JavaScript (без фреймворков и сборщиков). Включает тёмную/светлую тему, интерактивные элементы, калькулятор стоимости в гривнах (₴) и встроенную админ-панель для управления проектами.

### ✨ Основные возможности

- **Главная страница (`index.html`)**:
  - Hero-блок с эффектом печатной машинки и фоном, реагирующим на движение курсора.
  - Блок «Последние проекты» — автоматически подтягивает 3 свежих проекта из `localStorage`.
  - Интерактивный блок «Стек и навыки» с фильтрацией по направлениям и детальным описанием технологий.
- **Проекты (`projects.html`)**:
  - Живой поиск по названию и стеку, фильтрация по категориям (`Все`, `Лендинги`, `Веб-приложения`, `Боты/AI`).
  - Модальное окно с подробным описанием, стеком, превью и ссылками на демо / GitHub.
- **Обо мне и услуги (`about.html`)**:
  - Биография и таймлайн образования.
  - Интерактивный калькулятор стоимости и сроков разработки в гривнах (`₴`).
- **Контакты (`contact.html`)**:
  - Быстрые кнопки копирования («Скопировано!») и прямые переходы (`Email`, `Telegram`, `Телефон`, `GitHub`).
  - Форма обратной связи с клиентской валидацией.
- **Админ-панель (`admin.html`)**:
  - Вход по паролю (проверка через SHA-256 хэш в `Web Crypto API`).
  - Полный CRUD для проектов: добавление (с выбором градиентной обложки или URL изображения), редактирование, удаление с подтверждением и сброс к демо-набору.
- **Общий дизайн**:
  - Dark / Light Mode с сохранением выбора в `localStorage`.
  - Карточки с эффектом `glassmorphism` и плавными `IntersectionObserver` scroll-анимациями.

### 📁 Структура проекта

```text
├── index.html          # Главная страница
├── projects.html       # Каталог проектов с поиском и фильтрами
├── about.html          # Биография, образование и калькулятор стоимости
├── contact.html        # Контакты и форма обратной связи
├── admin.html          # Админ-панель управления проектами
├── css/
│   └── styles.css      # Общие стили, темы и адаптивная сетка
├── js/
│   ├── store.js        # Хранилище проектов (localStorage) и CRUD
│   ├── main.js         # Навигация, футер, темы, модальное окно и toast
│   ├── home.js         # Логика главной страницы
│   ├── projects.js     # Поиск и фильтрация проектов
│   ├── about.js        # Калькулятор стоимости
│   ├── contact.js      # Копирование контактов и валидация формы
│   └── admin.js        # Авторизация (SHA-256) и управление проектами
└── README.md
```

### 🚀 Запуск локально

Так как проект использует ES-модули (`<script type="module">`), открывайте его через локальный HTTP-сервер:

```bash
# Вариант 1: Node.js
npx serve .

# Вариант 2: Python
python -m http.server 4173
```

Или используйте расширение **Live Server** в VS Code.

### 📬 Контакты

- **GitHub:** [github.com/Vsesla](https://github.com/Vsesla)
- **Email:** showvseslav@gmail.com
- **Telegram / Тел.:** +38 (066) 464-06-15

---

## 🇬🇧 English

A modern multi-page web developer portfolio built with pure HTML5, CSS3, and modular vanilla JavaScript (zero frameworks or build tools). Features Dark/Light theme switching, interactive UI components, a project cost calculator in UAH (₴), and a built-in admin panel for managing portfolio projects.

### ✨ Key Features

- **Home (`index.html`)**:
  - Interactive Hero section with a typewriter role animation and cursor-reactive background.
  - Featured Projects section dynamically loading the 3 latest projects from `localStorage`.
  - Interactive Tech Stack section with category filters and clickable skill cards.
- **Projects (`projects.html`)**:
  - Live search by title or stack and category filtering (`All`, `Landings`, `Web Apps`, `Bots/AI`).
  - Project detail modal with full description, tech stack tags, preview cover, and demo / GitHub links.
- **About & Services (`about.html`)**:
  - Personal bio and education timeline.
  - Interactive project cost and timeline estimator in UAH (`₴`).
- **Contact (`contact.html`)**:
  - One-click copy buttons and direct action links (`Email`, `Telegram`, `Phone`, `GitHub`).
  - Contact form with client-side validation.
- **Admin Panel (`admin.html`)**:
  - Password-protected access using SHA-256 hashing via the `Web Crypto API`.
  - Full project CRUD: create (with custom image URL or gradient preset picker), edit, delete with confirmation modal, and reset to demo projects.
- **Design & UX**:
  - Persistent Dark / Light Mode stored in `localStorage`.
  - Glassmorphism cards, responsive Grid/Flexbox layout, and `IntersectionObserver` scroll-reveal animations.

### 📁 Project Structure

```text
├── index.html          # Home page
├── projects.html       # Portfolio catalog with search & filters
├── about.html          # Bio, education timeline & cost calculator
├── contact.html        # Contacts & feedback form
├── admin.html          # Project management admin panel
├── css/
│   └── styles.css      # Shared styles, themes & responsive layout
├── js/
│   ├── store.js        # localStorage project store & CRUD helpers
│   ├── main.js         # Shared header/footer, theme toggle, modal & toasts
│   ├── home.js         # Hero typewriter, cursor bg & interactive stack
│   ├── projects.js     # Search & category filtering
│   ├── about.js        # Cost calculator logic
│   ├── contact.js      # Clipboard copy & form validation
│   └── admin.js        # SHA-256 auth & project CRUD UI
└── README.md
```

### 🚀 Running Locally

Because the project uses native ES modules (`<script type="module">`), serve it over a local HTTP server:

```bash
# Option 1: Node.js
npx serve .

# Option 2: Python
python -m http.server 4173
```

Or open with the **Live Server** extension in VS Code.

### 📬 Contact

- **GitHub:** [github.com/Vsesla](https://github.com/Vsesla)
- **Email:** showvseslav@gmail.com
- **Telegram / Phone:** +38 (066) 464-06-15
