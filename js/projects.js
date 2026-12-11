import { getProjects, getProjectById, renderProjectCardHTML } from './store.js';
import { initLayout, openProjectModal, refreshScrollReveal } from './main.js';

initLayout('projects');

let activeCategory = 'Все';
let searchQuery = '';

const grid = document.getElementById('projects-grid');
const countEl = document.getElementById('projects-count');
const searchInput = document.getElementById('project-search');

function renderProjects() {
  if (!grid) return;
  const all = getProjects();
  const query = searchQuery.trim().toLowerCase();

  const filtered = all.filter((project) => {
    const matchesCategory =
      activeCategory === 'Все' || project.category === activeCategory;
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      (project.stack || []).some((t) => t.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  if (countEl) {
    countEl.textContent = `Найдено: ${filtered.length} из ${all.length}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="glass-card empty-state" style="grid-column: 1 / -1;">
        <p style="font-size: 1.1rem; margin-bottom: 10px;">По вашему запросу проекты не найдены.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Сбросить фильтры</button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      activeCategory = 'Все';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      document.querySelectorAll('#category-filters .filter-pill').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-category') === 'Все');
      });
      renderProjects();
    });
    return;
  }

  grid.innerHTML = filtered.map(renderProjectCardHTML).join('');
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

  refreshScrollReveal();
}

document.querySelectorAll('#category-filters .filter-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    document
      .querySelectorAll('#category-filters .filter-pill')
      .forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category') || 'Все';
    renderProjects();
  });
});

searchInput?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProjects();
});

renderProjects();
refreshScrollReveal();
