import { escapeHtml, GRADIENT_PRESETS } from './store.js';

const THEME_KEY = 'portfolio_theme';

export function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
  );
  btn.setAttribute(
    'title',
    theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'
  );
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  updateThemeIcon(next);
}

export function initLayout(activePage) {
  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');

  const navItems = [
    { href: 'index.html', label: 'Главная', id: 'index' },
    { href: 'projects.html', label: 'Проекты', id: 'projects' },
    { href: 'about.html', label: 'Обо мне', id: 'about' },
    { href: 'contact.html', label: 'Контакты', id: 'contact' },
  ];

  if (header) {
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo">
          &lt;<span>dev.alex</span> /&gt;
        </a>
        <ul class="nav-links" id="nav-links">
          ${navItems
            .map(
              (item) => `
            <li>
              <a href="${item.href}" class="nav-link ${
                activePage === item.id ? 'active' : ''
              }">${item.label}</a>
            </li>`
            )
            .join('')}
        </ul>
        <div class="nav-actions">
          <button type="button" id="theme-toggle" class="icon-btn" aria-label="Переключить тему">☀️</button>
          <button type="button" id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Меню">☰</button>
        </div>
      </div>
    `;

    const themeBtn = document.getElementById('theme-toggle');
    themeBtn?.addEventListener('click', toggleTheme);

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    mobileBtn?.addEventListener('click', () => {
      navLinks?.classList.toggle('open');
    });
  }

  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          <a href="index.html" class="brand-logo">&lt;<span>dev.alex</span> /&gt;</a>
          <p style="color: var(--text-secondary); font-size: 0.88rem; margin-top: 6px;">
            © ${year} Алексей Соколов. Современные веб-решения и интерфейсы.
          </p>
        </div>
        <div class="footer-links">
          <a href="index.html">Главная</a>
          <a href="projects.html">Проекты</a>
          <a href="about.html">Обо мне</a>
          <a href="contact.html">Контакты</a>
          <a href="admin.html" class="footer-admin-link">Управление</a>
        </div>
      </div>
    `;
  }

  initTheme();
  ensureToastContainer();
}

function ensureToastContainer() {
  if (!document.getElementById('toast-container')) {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
}

export function showToast(message, icon = '✨') {
  ensureToastContainer();
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

let revealObserver = null;

export function refreshScrollReveal() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
  }

  elements.forEach((el) => revealObserver.observe(el));
}

export function initProjectModal() {
  if (document.getElementById('project-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'project-modal';
  modal.className = 'modal-backdrop';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
      <button type="button" class="modal-close" id="modal-close-btn" aria-label="Закрыть">✕</button>
      <div class="modal-cover" id="modal-cover"></div>
      <div class="modal-body">
        <span class="section-eyebrow" id="modal-project-category"></span>
        <h2 id="modal-project-title" style="font-size: 1.7rem; margin-bottom: 12px;"></h2>
        <p id="modal-project-desc" style="color: var(--text-secondary); margin-bottom: 20px;"></p>
        <div style="margin-bottom: 8px; font-weight: 600; font-size: 0.9rem;">Технологии:</div>
        <div class="tags-list" id="modal-project-stack"></div>
        <div class="modal-actions" id="modal-project-actions"></div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.getElementById('modal-close-btn')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
}

export function openProjectModal(project) {
  initProjectModal();
  const modal = document.getElementById('project-modal');
  const cover = document.getElementById('modal-cover');
  const category = document.getElementById('modal-project-category');
  const title = document.getElementById('modal-project-title');
  const desc = document.getElementById('modal-project-desc');
  const stack = document.getElementById('modal-project-stack');
  const actions = document.getElementById('modal-project-actions');

  const gradient = project.gradient || GRADIENT_PRESETS[0].css;
  cover.style.background = gradient;
  cover.innerHTML = project.imageUrl
    ? `<img src="${escapeHtml(project.imageUrl)}" alt="${escapeHtml(project.title)}" onerror="this.remove()">`
    : '';

  category.textContent = project.category;
  title.textContent = project.title;
  desc.textContent = project.description;
  stack.innerHTML = (project.stack || [])
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join('');

  const links = [];
  if (project.demoUrl) {
    links.push(
      `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Открыть демо ↗</a>`
    );
  }
  if (project.githubUrl) {
    links.push(
      `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub репозиторий</a>`
    );
  }
  actions.innerHTML = links.join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
