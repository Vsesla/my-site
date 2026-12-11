const STORAGE_KEY = 'portfolio_projects_v1';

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
    id: 'proj-novapay',
    title: 'NovaPay Analytics',
    category: 'Веб-приложения',
    description:
      'Финтех-панель аналитики транзакций и управления подписками в реальном времени. Включает интерактивные графики, экспорт отчетов и ролевую модель доступа.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[0].css,
    demoUrl: 'https://example.com/novapay',
    githubUrl: 'https://github.com/alex-dev/novapay-analytics',
    createdAt: 1735000005000,
  },
  {
    id: 'proj-promptcraft',
    title: 'PromptCraft AI Bot',
    category: 'Боты/AI',
    description:
      'Интеллектуальный Telegram-бот и веб-кабинет для суммаризации PDF-документов, генерации промптов и автоматических ответов клиентам на базе LLM.',
    stack: ['Python', 'Aiogram', 'OpenAI API', 'FastAPI', 'Redis'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[1].css,
    demoUrl: 'https://t.me/promptcraft_demo',
    githubUrl: 'https://github.com/alex-dev/promptcraft-ai',
    createdAt: 1735000004000,
  },
  {
    id: 'proj-aurastudio',
    title: 'Aura Architecture',
    category: 'Лендинги',
    description:
      'Имиджевый многосекционный лендинг для архитектурного бюро с плавными scroll-анимациями, интерактивной галереей объектов и формой расчёта проекта.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[2].css,
    demoUrl: 'https://example.com/aura-studio',
    githubUrl: 'https://github.com/alex-dev/aura-architecture',
    createdAt: 1735000003000,
  },
  {
    id: 'proj-taskflow',
    title: 'TaskFlow Kanban',
    category: 'Веб-приложения',
    description:
      'Совместный таск-трекер для продуктовых команд с drag-and-drop досками, фильтрацией по спринтам, тёмной темой и мгновенной синхронизацией.',
    stack: ['Vue 3', 'Vite', 'Supabase', 'Pinia'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[4].css,
    demoUrl: 'https://example.com/taskflow',
    githubUrl: 'https://github.com/alex-dev/taskflow-kanban',
    createdAt: 1735000002000,
  },
  {
    id: 'proj-veloclub',
    title: 'VeloClub Promo',
    category: 'Лендинги',
    description:
      'Яркий промо-сайт городского велошеринга с интерактивной картой станций, калькулятором абонементов и адаптацией под мобильные устройства.',
    stack: ['Next.js', 'CSS Modules', 'Leaflet', 'TypeScript'],
    imageUrl: '',
    gradient: GRADIENT_PRESETS[3].css,
    demoUrl: 'https://example.com/veloclub',
    githubUrl: 'https://github.com/alex-dev/veloclub-promo',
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
