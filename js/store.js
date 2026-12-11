const STORAGE_KEY = 'portfolio_projects_v2';

export const CATEGORIES = ['Лендинги', 'Веб-приложения', 'Боты/AI'];

export const GRADIENT_PRESETS = [
  {
    id: 'indigo',
    name: 'Cyber Indigo',
    css: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
  },
  {
    id: 'violet',
    name: 'Violet Nebula',
    css: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
  },
  {
    id: 'emerald',
    name: 'Emerald Glow',
    css: 'linear-gradient(135deg, #059669 0%, #22d3ee 100%)',
  },
  {
    id: 'sunset',
    name: 'Sunset Coral',
    css: 'linear-gradient(135deg, #f97316 0%, #e11d48 100%)',
  },
  {
    id: 'ocean',
    name: 'Deep Ocean',
    css: 'linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%)',
  },
  {
    id: 'amber',
    name: 'Amber Gold',
    css: 'linear-gradient(135deg, #d97706 0%, #7c2d12 100%)',
  },
];

export const DEFAULT_PROJECTS = [
  {
    id: 'proj-flask-store',
    title: 'Flask Clothing Store',
    category: 'Веб-приложения',
    description:
      'Интернет-магазин одежды на Python (Flask) с авторизацией пользователей, админ-панелью, корзиной, оформлением заказов, управлением товарами и загрузкой изображений.',
    stack: ['Python', 'Flask', 'HTML/CSS', 'SQLite'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[0].css,
    demoUrl: '',
    githubUrl: 'https://github.com/Vsesla/-Flask-Clothing-Store',
    createdAt: 1735000005000,
  },
  {
    id: 'proj-promptcraft',
    title: 'PromptCraft AI Bot (Демо-концепт)',
    category: 'Боты/AI',
    description:
      'Учебный демо-концепт Telegram-бота и веб-интерфейса для суммаризации текстов, генерации промптов и автоответов на базе LLM.',
    stack: ['Python', 'Aiogram', 'OpenAI API', 'FastAPI'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[1].css,
    demoUrl: '',
    githubUrl: 'https://github.com/Vsesla',
    createdAt: 1735000004000,
  },
  {
    id: 'proj-aurastudio',
    title: 'Aura Studio Landing (Учебный концепт)',
    category: 'Лендинги',
    description:
      'Учебный концепт имиджевого лендинга для дизайн-студии с плавными scroll-анимациями, адаптивной сеткой и формой обратной связи.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[2].css,
    demoUrl: '',
    githubUrl: 'https://github.com/Vsesla',
    createdAt: 1735000003000,
  },
  {
    id: 'proj-taskflow',
    title: 'TaskFlow Kanban (Учебный концепт)',
    category: 'Веб-приложения',
    description:
      'Учебный концепт таск-трекера с досками задач, фильтрацией по статусам, тёмной темой и сохранением состояния в браузере.',
    stack: ['JavaScript', 'CSS Grid', 'LocalStorage'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[4].css,
    demoUrl: '',
    githubUrl: 'https://github.com/Vsesla',
    createdAt: 1735000002000,
  },
  {
    id: 'proj-veloclub',
    title: 'VeloClub Promo (Демо-концепт)',
    category: 'Лендинги',
    description:
      'Демо-концепт промо-сайта городского велопроката с интерактивным выбором тарифов и полной адаптацией под мобильные устройства.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[3].css,
    demoUrl: '',
    githubUrl: 'https://github.com/Vsesla',
    createdAt: 1735000001000,
  },
];

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function getProjects() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    const initial = structuredClone(DEFAULT_PROJECTS);
    saveProjects(initial);
    return initial;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid projects array');
    }
    return parsed;
  } catch {
    const initial = structuredClone(DEFAULT_PROJECTS);
    saveProjects(initial);
    return initial;
  }
}

export function getLatestProjects(limit = 3) {
  return getProjects().slice(0, limit);
}

export function getProjectById(id) {
  return getProjects().find((p) => p.id === id) || null;
}

export function addProject(data) {
  const projects = getProjects();
  const newProject = {
    id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: data.title.trim(),
    category: data.category,
    description: data.description.trim(),
    stack: Array.isArray(data.stack)
      ? data.stack.map((s) => s.trim()).filter(Boolean)
      : [],
    imageUrl: (data.imageUrl || '').trim(),
    gradient: data.gradient || GRADIENT_PRESETS[0].css,
    demoUrl: (data.demoUrl || '').trim(),
    githubUrl: (data.githubUrl || '').trim(),
    createdAt: Date.now(),
  };
  projects.unshift(newProject);
  saveProjects(projects);
  return newProject;
}

export function updateProject(id, updates) {
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const updated = {
    ...projects[idx],
    ...updates,
    title: (updates.title ?? projects[idx].title).trim(),
    description: (updates.description ?? projects[idx].description).trim(),
    stack: Array.isArray(updates.stack)
      ? updates.stack.map((s) => s.trim()).filter(Boolean)
      : projects[idx].stack,
    imageUrl: (updates.imageUrl ?? projects[idx].imageUrl ?? '').trim(),
    demoUrl: (updates.demoUrl ?? projects[idx].demoUrl ?? '').trim(),
    githubUrl: (updates.githubUrl ?? projects[idx].githubUrl ?? '').trim(),
  };

  projects[idx] = updated;
  saveProjects(projects);
  return updated;
}

export function deleteProject(id) {
  const projects = getProjects().filter((p) => p.id !== id);
  saveProjects(projects);
  return projects;
}

export function resetDemoProjects() {
  const fresh = structuredClone(DEFAULT_PROJECTS);
  saveProjects(fresh);
  return fresh;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderProjectCardHTML(project) {
  const safeTitle = escapeHtml(project.title);
  const safeCategory = escapeHtml(project.category);
  const safeDesc = escapeHtml(project.description);
  const safeGradient = project.gradient || GRADIENT_PRESETS[0].css;
  const imgTag = project.imageUrl
    ? `<img src="${escapeHtml(project.imageUrl)}" alt="${safeTitle}" loading="lazy" onerror="this.remove()">`
    : '';

  const tagsHTML = (project.stack || [])
    .slice(0, 4)
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join('');

  return `
    <article class="glass-card project-card reveal" data-project-id="${escapeHtml(project.id)}" tabindex="0" role="button" aria-label="Открыть проект ${safeTitle}">
      <div class="project-cover" style="background: ${safeGradient};">
        ${imgTag}
        <div class="project-cover-overlay"></div>
        <span class="project-category-badge">${safeCategory}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${safeTitle}</h3>
        <p class="project-desc">${safeDesc}</p>
        <div class="tags-list">${tagsHTML}</div>
      </div>
    </article>
  `;
}
