import {
  GRADIENT_PRESETS,
  getProjects,
  getProjectById,
  addProject,
  updateProject,
  deleteProject,
  resetDemoProjects,
  escapeHtml,
} from './store.js';
import { initLayout, showToast } from './main.js';

initLayout('admin');

const AUTH_KEY = 'portfolio_admin_auth';
const ADMIN_PASSWORD_HASH =
  '3aea9ec85444ba8890124af7dd772e3113ce9d6ba17ece958c2b61c162700747';

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const authSection = document.getElementById('admin-auth-section');
const dashboardSection = document.getElementById('admin-dashboard');
const loginForm = document.getElementById('admin-login-form');
const passwordInput = document.getElementById('admin-password');
const authErrorGroup = document.getElementById('auth-error-group');

function updateAuthUI() {
  const isAuthed = sessionStorage.getItem(AUTH_KEY) === '1';
  authSection.style.display = isAuthed ? 'none' : 'block';
  dashboardSection.style.display = isAuthed ? 'block' : 'none';
  if (isAuthed) {
    renderProjectList();
  }
}

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const enteredHash = await hashPassword(passwordInput.value);
  if (enteredHash === ADMIN_PASSWORD_HASH) {
    authErrorGroup.classList.remove('has-error');
    sessionStorage.setItem(AUTH_KEY, '1');
    passwordInput.value = '';
    updateAuthUI();
    showToast('Добро пожаловать в админ-панель!', '🔓');
  } else {
    authErrorGroup.classList.add('has-error');
  }
});

document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
  sessionStorage.removeItem(AUTH_KEY);
  updateAuthUI();
  showToast('Вы вышли из админ-панели', '🔒');
});

// Gradient Picker
let selectedGradient = GRADIENT_PRESETS[0].css;
const gradientPicker = document.getElementById('gradient-picker');

function renderGradientPicker() {
  if (!gradientPicker) return;
  gradientPicker.innerHTML = GRADIENT_PRESETS.map(
    (g) => `
      <button
        type="button"
        class="gradient-swatch ${g.css === selectedGradient ? 'active' : ''}"
        style="background: ${g.css};"
        title="${escapeHtml(g.name)}"
        data-gradient="${escapeHtml(g.css)}"
        aria-label="Выбрать градиент ${escapeHtml(g.name)}"
      ></button>
    `
  ).join('');

  gradientPicker.querySelectorAll('.gradient-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGradient = btn.getAttribute('data-gradient') || GRADIENT_PRESETS[0].css;
      renderGradientPicker();
    });
  });
}

// Confirmation Modal Helper
const confirmModal = document.getElementById('confirm-modal');
const confirmTitle = document.getElementById('confirm-title');
const confirmMsg = document.getElementById('confirm-message');
const confirmOk = document.getElementById('confirm-ok-btn');
const confirmCancel = document.getElementById('confirm-cancel-btn');
let confirmAction = null;

function openConfirm({ title, message, okLabel = 'Подтвердить', onConfirm }) {
  confirmTitle.textContent = title;
  confirmMsg.textContent = message;
  confirmOk.textContent = okLabel;
  confirmAction = onConfirm;
  confirmModal.classList.add('open');
  confirmModal.setAttribute('aria-hidden', 'false');
}

function closeConfirm() {
  confirmModal.classList.remove('open');
  confirmModal.setAttribute('aria-hidden', 'true');
  confirmAction = null;
}

confirmCancel?.addEventListener('click', closeConfirm);
confirmModal?.addEventListener('click', (e) => {
  if (e.target === confirmModal) closeConfirm();
});
confirmOk?.addEventListener('click', () => {
  if (confirmAction) confirmAction();
  closeConfirm();
});

// Project Form CRUD
const projectForm = document.getElementById('project-form');
const editIdInput = document.getElementById('edit-project-id');
const formHeading = document.getElementById('form-heading');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

function resetForm() {
  projectForm.reset();
  editIdInput.value = '';
  formHeading.textContent = 'Добавить проект';
  cancelEditBtn.style.display = 'none';
  selectedGradient = GRADIENT_PRESETS[0].css;
  renderGradientPicker();
}

cancelEditBtn?.addEventListener('click', resetForm);

projectForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('proj-title').value.trim();
  const category = document.getElementById('proj-category').value;
  const description = document.getElementById('proj-desc').value.trim();
  const stackRaw = document.getElementById('proj-stack').value;
  const imageUrl = document.getElementById('proj-image').value.trim();
  const demoUrl = document.getElementById('proj-demo').value.trim();
  const githubUrl = document.getElementById('proj-github').value.trim();

  if (!title || !description) {
    showToast('Заполните название и описание проекта', '⚠️');
    return;
  }

  const stack = stackRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = {
    title,
    category,
    description,
    stack,
    imageUrl,
    gradient: selectedGradient,
    demoUrl,
    githubUrl,
  };

  const editId = editIdInput.value;
  if (editId) {
    updateProject(editId, payload);
    showToast(`Проект «${title}» обновлён`, '✏️');
  } else {
    addProject(payload);
    showToast(`Проект «${title}» добавлен`, '✅');
  }

  resetForm();
  renderProjectList();
});

function startEdit(id) {
  const proj = getProjectById(id);
  if (!proj) return;

  editIdInput.value = proj.id;
  document.getElementById('proj-title').value = proj.title;
  document.getElementById('proj-category').value = proj.category;
  document.getElementById('proj-desc').value = proj.description;
  document.getElementById('proj-stack').value = (proj.stack || []).join(', ');
  document.getElementById('proj-image').value = proj.imageUrl || '';
  document.getElementById('proj-demo').value = proj.demoUrl || '';
  document.getElementById('proj-github').value = proj.githubUrl || '';

  selectedGradient = proj.gradient || GRADIENT_PRESETS[0].css;
  renderGradientPicker();

  formHeading.textContent = `Редактирование: ${proj.title}`;
  cancelEditBtn.style.display = 'inline-flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProjectList() {
  const listEl = document.getElementById('admin-project-list');
  const countEl = document.getElementById('admin-count');
  const projects = getProjects();

  if (countEl) countEl.textContent = `Всего: ${projects.length}`;
  if (!listEl) return;

  if (projects.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="padding: 32px 12px;">
        Список проектов пуст. Добавьте новый проект слева или восстановите демо-данные.
      </div>
    `;
    return;
  }

  listEl.innerHTML = projects
    .map((p) => {
      const thumbImg = p.imageUrl
        ? `<img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.title)}" onerror="this.remove()">`
        : '';
      return `
        <div class="glass-card admin-project-item">
          <div style="display: flex; align-items: center; gap: 14px; min-width: 0; flex: 1;">
            <div class="admin-project-thumb" style="background: ${p.gradient || GRADIENT_PRESETS[0].css};">
              ${thumbImg}
            </div>
            <div style="min-width: 0;">
              <div style="font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                ${escapeHtml(p.title)}
              </div>
              <div style="font-size: 0.82rem; color: var(--text-secondary);">
                ${escapeHtml(p.category)} · ${(p.stack || []).slice(0, 3).map(escapeHtml).join(', ')}
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 8px; flex-shrink: 0;">
            <button type="button" class="btn btn-secondary btn-sm edit-btn" data-id="${escapeHtml(p.id)}">Изменить</button>
            <button type="button" class="btn btn-danger btn-sm delete-btn" data-id="${escapeHtml(p.id)}" data-title="${escapeHtml(p.title)}">Удалить</button>
          </div>
        </div>
      `;
    })
    .join('');

  listEl.querySelectorAll('.edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => startEdit(btn.getAttribute('data-id')));
  });

  listEl.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const title = btn.getAttribute('data-title');
      openConfirm({
        title: 'Удалить проект?',
        message: `Вы уверены, что хотите удалить проект «${title}»? Это действие нельзя отменить.`,
        okLabel: 'Удалить',
        onConfirm: () => {
          deleteProject(id);
          if (editIdInput.value === id) resetForm();
          renderProjectList();
          showToast(`Проект «${title}» удалён`, '🗑️');
        },
      });
    });
  });
}

document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
  openConfirm({
    title: 'Сбросить к демо-проектам?',
    message: 'Все текущие изменения будут заменены на 5 исходных демо-проектов.',
    okLabel: 'Сбросить',
    onConfirm: () => {
      resetDemoProjects();
      resetForm();
      renderProjectList();
      showToast('Восстановлены демо-проекты', '🔄');
    },
  });
});

renderGradientPicker();
updateAuthUI();
