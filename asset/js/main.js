/* ==========================================================================
   Kaz's Portfolio — lightweight UI behaviour (no dependencies)
   - Project cards + detail modals rendered from the PROJECTS array
   - Skill category filter
   - Mobile nav toggle + active-section highlighting
   ========================================================================== */

/* --------------------------------------------------------------------------
   Selected projects — edit this array to add / update projects.
   image: path to a screenshot (optional). Without it, an icon placeholder
          is shown using `icon` (one of the keys in ICONS below).
   links: { github, demo } — omit a key to hide that button.
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'job-hunter',
    title: 'Job Hunter',
    kicker: 'AI · Automation · Scraping',
    summary:
      'An automated pipeline that collects job listings, screens them with an LLM and notifies me only about the roles that match.',
    tags: ['Python', 'Gemini API', 'Scraping', 'Automation', 'GitHub Actions'],
    icon: 'robot',
    background:
      'Manually checking several job boards every day was slow and repetitive. I built a pipeline that does the searching, filtering and shortlisting for me, so I only review relevant roles.',
    architecture: [
      'Plugin-based scrapers per job site, plus parsing of job-alert emails via IMAP',
      'SQLite cache to skip already-seen listings before fetching details',
      'Rule-based pre-filtering, then batched Gemini API classification of employment type, location and priority',
      'Shortlisted roles appended to Google Sheets (de-duplicated by job key / URL) and a summary email sent via Gmail',
      'Scheduled twice a day on GitHub Actions, so it runs without a local machine'
    ],
    highlights: [
      'Cheap rules first, LLM second — keeps API cost and latency low',
      'Dry-run and no-LLM modes to safely test scrapers and prompts',
      'Prompt design tuned for consistent, structured classification output'
    ],
    links: {},
    privateNote: 'Private repository — details available on request'
  },
  {
    id: 'kitchen-studio',
    title: 'Kitchen Studio Site (Miyabisai)',
    kicker: 'Modern Web · Client Work',
    summary:
      'A fast, SEO-optimised business website built with Next.js, a headless CMS and Cloudflare, delivered pro bono for a real client.',
    tags: ['Next.js', 'TypeScript', 'MicroCMS', 'Resend API', 'Cloudflare'],
    image: 'asset/img/engineering/kitchen-studio.webp',
    background:
      'The client needed a modern website they could update themselves, without relying on an engineer for every content change.',
    architecture: [
      'Next.js (TypeScript) frontend designed with SEO and performance in mind',
      'MicroCMS as a headless CMS so non-engineers can manage content',
      'Contact form with automated transactional email via the Resend API',
      'Deployed on Cloudflare for edge delivery and high availability'
    ],
    highlights: [
      'Content workflow designed around the client’s day-to-day operations',
      'Served as lead web developer on a pro bono basis'
    ],
    links: {
      github: 'https://github.com/ksuwa55/kitchenstudio-site',
      demo: 'https://miyabisai.com'
    }
  },
  {
    id: 'online-test-platform',
    title: 'Online Test Management Platform',
    kicker: 'Full-stack Web · MSc Dissertation',
    summary:
      'An online test management system built for my MSc dissertation at Oxford Brookes University (Distinction).',
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    image: 'asset/img/engineering/online-test-platform.webp',
    background:
      'Developed as my MSc Computing Science dissertation to explore how a simple, usable platform could support creating, running and marking tests.',
    architecture: [
      'Laravel (PHP) MVC application backed by a MySQL database',
      'Relational schema designed from scratch for users, tests, questions and results',
      'Authentication and role-based access control',
      'Automated scoring logic and result management'
    ],
    highlights: [
      'Implemented end-to-end, from database design to authentication and grading',
      'Kept the UI deliberately simple to maximise usability',
      'Awarded a Distinction'
    ],
    links: {
      github: 'https://github.com/ksuwa55/online-test-management-platform'
    }
  },
  {
    id: 'portfolio-site',
    title: 'Portfolio Website (This Site)',
    kicker: 'Information Design · UI',
    summary:
      'A lightweight portfolio that separates engineering and research work, switchable in one click.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    image: 'asset/img/engineering/portfolio-site.webp',
    background:
      'I wanted one site that presents both my engineering work and my doctoral research clearly, without either getting buried.',
    architecture: [
      'Two static pages (Engineering / Research) sharing one stylesheet and one script',
      'Mode-specific accent colours driven by CSS custom properties',
      'Project cards and modals rendered from a single JavaScript data array',
      'Hosted on GitHub Pages — no build step, no framework'
    ],
    highlights: [
      'Zero dependencies and low maintenance cost',
      'Responsive layout with WebP-optimised images',
      'Accessible native <dialog> modals and keyboard-friendly navigation'
    ],
    links: {
      github: 'https://github.com/ksuwa55/Kaz-s-site'
    }
  }
];

const ICONS = {
  robot:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5M2 13v2M22 13v2"/></svg>',
  storefront:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M5 12v8h14v-8M10 20v-5h4v5"/></svg>'
};

const GITHUB_SVG =
  '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function thumbHtml(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="Screenshot of ${escapeHtml(p.title)}" loading="lazy" width="640" height="360">`;
  }
  return `<div class="thumb-placeholder">${ICONS[p.icon] || ''}<span>${escapeHtml(p.kicker.split('·')[0].trim())}</span></div>`;
}

function tagsHtml(tags) {
  return `<ul class="tag-list">${tags.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join('')}</ul>`;
}

function linksHtml(p, includeDetails) {
  const out = [];
  if (includeDetails) {
    out.push(`<button type="button" class="btn btn-primary" data-open-project="${p.id}">Details</button>`);
  }
  if (p.links.github) {
    out.push(`<a class="btn btn-ghost" href="${p.links.github}" target="_blank" rel="noopener">${GITHUB_SVG} GitHub</a>`);
  }
  if (p.links.demo) {
    out.push(`<a class="btn btn-ghost" href="${p.links.demo}" target="_blank" rel="noopener">Live site ↗</a>`);
  }
  if (!p.links.github && p.privateNote) {
    out.push(`<span class="btn btn-muted" title="${escapeHtml(p.privateNote)}">${GITHUB_SVG} Private repo</span>`);
  }
  return `<div class="project-actions">${out.join('')}</div>`;
}

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p) => `
    <article class="project-card">
      <button type="button" class="project-thumb" data-open-project="${p.id}" aria-label="Open details for ${escapeHtml(p.title)}">
        ${thumbHtml(p)}
      </button>
      <div class="project-body">
        <span class="project-kicker">${escapeHtml(p.kicker)}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="project-summary">${escapeHtml(p.summary)}</p>
        ${tagsHtml(p.tags)}
        ${linksHtml(p, true)}
      </div>
    </article>`).join('');

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) openProject(trigger.dataset.openProject);
  });
}

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const modal = document.getElementById('project-modal');
  if (!p || !modal) return;

  const list = (items) => `<ul>${items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;

  modal.querySelector('.modal-content').innerHTML = `
    <div class="modal-hero">${thumbHtml(p)}</div>
    <div class="modal-body">
      <span class="project-kicker">${escapeHtml(p.kicker)}</span>
      <h3 id="project-modal-title">${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.summary)}</p>
      <h4>Background</h4>
      <p>${escapeHtml(p.background)}</p>
      <h4>Architecture</h4>
      ${list(p.architecture)}
      <h4>Highlights</h4>
      ${list(p.highlights)}
      <h4>Tech stack</h4>
      ${tagsHtml(p.tags)}
      ${p.privateNote && !p.links.github ? `<p style="margin-top:1rem;font-size:.85rem;">${escapeHtml(p.privateNote)}.</p>` : ''}
      ${linksHtml(p, false)}
    </div>`;

  modal.showModal();
}

function initModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
  // Close when clicking the backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
}

/* ---------- Skill category filter ---------- */
function initSkillFilter() {
  const bar = document.getElementById('skill-filter');
  if (!bar) return;
  const groups = document.querySelectorAll('.skill-group');

  bar.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const filter = chip.dataset.filter;

    bar.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    groups.forEach((g) => {
      g.hidden = filter !== 'all' && g.dataset.category !== filter;
    });
  });
}

/* ---------- Navigation ---------- */
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.section-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Highlight the nav link for the section currently in view
  const links = document.querySelectorAll('.section-nav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map([...links].map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-active'));
      const link = byId.get(entry.target.id);
      if (link) link.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

function initYear() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initModal();
  initSkillFilter();
  initNav();
  initYear();
});
