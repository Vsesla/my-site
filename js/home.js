import { getLatestProjects, getProjectById, renderProjectCardHTML, escapeHtml } from './store.js';
import { initLayout, openProjectModal, refreshScrollReveal } from './main.js';

initLayout('index');

// 1. Typewriter Effect
const ROLES = ['Fullstack-разработчик', 'UI/UX энтузиаст', 'Вайб-кодер'];
const typeTarget = document.getElementById('typewriter-text');

if (typeTarget) {
  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentRole = ROLES[roleIndex];
    if (isDeleting) {
      charIndex--;
      typeTarget.textContent = currentRole.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 45);
    } else {
      charIndex++;
      typeTarget.textContent = currentRole.slice(0, charIndex);
      if (charIndex >= currentRole.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 80);
    }
  };

  setTimeout(tick, 1800);
}

// 2. Interactive Hero Cursor Background
const heroSection = document.getElementById('hero-section');
const heroBg = document.getElementById('hero-bg');

if (heroSection && heroBg) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroBg.style.setProperty('--mouse-x', `${x.toFixed(2)}%`);
    heroBg.style.setProperty('--mouse-y', `${y.toFixed(2)}%`);
  });
}

// 3. Featured Projects (3 latest from store)
function renderFeaturedProjects() {
  const grid = document.getElementById('featured-projects-grid');
  if (!grid) return;

  const projects = getLatestProjects(3);
  if (projects.length === 0) {
    grid.innerHTML = `
      <div class="glass-card empty-state" style="grid-column: 1 / -1;">
        Проектов пока нет. Добавьте первый проект в <a href="admin.html" style="color: var(--accent-hover); text-decoration: underline;">админ-панели</a>.
      </div>
    `;
    return;
  }

  grid.innerHTML = projects.map(renderProjectCardHTML).join('');
  grid.querySelectorAll('.project-card').forEach((card) => {
    const open = () => {
      const id = card.getAttribute('data-project-id');
      const proj = getProjectById(id);
      if (proj) openProjectModal(proj);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

renderFeaturedProjects();

// 4. Interactive Tech Stack
const STACK_ITEMS = [
  {
    name: 'Python & Flask',
    category: 'Backend',
    level: 85,
    exp: 'Уверенный',
    desc: 'Создание веб-приложений и интернет-магазинов на Flask с авторизацией, админкой, корзиной и загрузкой файлов.',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    level: 90,
    exp: 'Уверенный',
    desc: 'Семантическая вёрстка, CSS Grid/Flexbox, адаптивный дизайн, анимации и glassmorphism-интерфейсы.',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    level: 82,
    exp: 'Практика',
    desc: 'Модульный нативный JS, работа с DOM, localStorage, фильтрация, валидация форм и интерактивные виджеты.',
  },
  {
    name: 'SQLite & SQL',
    category: 'Backend',
    level: 78,
    exp: 'Практика',
    desc: 'Проектирование реляционных таблиц, хранение пользователей, товаров и заказов для Flask-приложений.',
  },
  {
    name: 'AI & Вайб-кодинг',
    category: 'AI & Tools',
    level: 88,
    exp: 'Ежедневно',
    desc: 'Использование современных AI-инструментов для быстрого прототипирования, рефакторинга и тестирования кода.',
  },
  {
    name: 'Git & GitHub',
    category: 'AI & Tools',
    level: 80,
    exp: 'Практика',
    desc: 'Ведение репозиториев, история коммитов, ветвление и публикация открытых проектов на GitHub.',
  },
  {
    name: 'UI/UX и прототипы',
    category: 'Frontend',
    level: 84,
    exp: 'Практика',
    desc: 'Продуманная структура страниц, тёмная/светлая темы, микроанимации и удобные пользовательские сценарии.',
  },
  {
    name: 'Telegram-боты',
    category: 'AI & Tools',
    level: 75,
    exp: 'Учебные проекты',
    desc: 'Разработка ботов на Python и интеграция с внешними API для автоматизации задач.',
  },
];

let activeStackCategory = 'Все';
let selectedStackName = STACK_ITEMS[0].name;

function updateStackDetail(item) {
  document.getElementById('stack-detail-cat').textContent = item.category;
  document.getElementById('stack-detail-title').textContent = item.name;
  document.getElementById('stack-detail-desc').textContent = item.desc;
  document.getElementById('stack-detail-exp').textContent = item.exp;
  document.getElementById('stack-detail-level').textContent = `Уровень: ${item.level}%`;
}

function renderStackGrid() {
  const grid = document.getElementById('stack-grid');
  if (!grid) return;

  const filtered =
    activeStackCategory === 'Все'
      ? STACK_ITEMS
      : STACK_ITEMS.filter((i) => i.category === activeStackCategory);

  if (!filtered.some((i) => i.name === selectedStackName) && filtered.length > 0) {
    selectedStackName = filtered[0].name;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="glass-card stack-card ${item.name === selectedStackName ? 'selected' : ''}" data-stack-name="${escapeHtml(item.name)}" tabindex="0" role="button">
        <div class="stack-card-top">
          <span class="stack-name">${escapeHtml(item.name)}</span>
          <span class="stack-level-badge">${item.level}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${item.level}%"></div>
        </div>
        <div class="stack-meta">${escapeHtml(item.category)} · ${escapeHtml(item.exp)}</div>
      </div>
    `
    )
    .join('');

  const selectedItem = filtered.find((i) => i.name === selectedStackName) || filtered[0];
  if (selectedItem) updateStackDetail(selectedItem);

  grid.querySelectorAll('.stack-card').forEach((card) => {
    const select = () => {
      selectedStackName = card.getAttribute('data-stack-name');
      renderStackGrid();
    };
    card.addEventListener('click', select);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });
}

document.querySelectorAll('#stack-filters .filter-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#stack-filters .filter-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeStackCategory = btn.getAttribute('data-stack-cat') || 'Все';
    renderStackGrid();
  });
});

renderStackGrid();
refreshScrollReveal();
