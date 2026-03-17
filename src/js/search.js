/* ============================================
   EMBER Search
   Substring search across all page content
   ============================================ */

import { navigate } from './router.js';
import { NAV_STRUCTURE } from './sidebar.js';

// Build search index from all pages
const searchIndex = [];

async function buildIndex() {
  const pages = [
    { path: '/overview',      loader: () => import('../pages/overview.js') },
    { path: '/principles',    loader: () => import('../pages/principles.js') },
    { path: '/logo',          loader: () => import('../pages/logo.js') },
    { path: '/colors',        loader: () => import('../pages/colors.js') },
    { path: '/typography',    loader: () => import('../pages/typography.js') },
    { path: '/spacing',       loader: () => import('../pages/spacing.js') },
    { path: '/iconography',   loader: () => import('../pages/iconography.js') },
    { path: '/atoms',         loader: () => import('../pages/atoms.js') },
    { path: '/molecules',     loader: () => import('../pages/molecules.js') },
    { path: '/organisms',     loader: () => import('../pages/organisms.js') },
    { path: '/accessibility', loader: () => import('../pages/accessibility.js') },
    { path: '/handoff',       loader: () => import('../pages/handoff.js') },
    { path: '/downloads',     loader: () => import('../pages/downloads.js') },
  ];

  for (const page of pages) {
    try {
      const mod = await page.loader();
      const render = mod.default || mod;
      const html = render();
      // Strip HTML tags to get plain text
      const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
      const navItem = findNavItem(page.path);
      searchIndex.push({
        path: page.path,
        text,
        label: navItem?.label || page.path,
        number: navItem?.number || '',
      });
    } catch {
      // Skip pages that fail to load
    }
  }
}

function findNavItem(path) {
  for (const group of NAV_STRUCTURE) {
    const item = group.items.find(i => i.path === path);
    if (item) return item;
  }
  return null;
}

function search(query) {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return searchIndex
    .filter(entry => entry.text.includes(q) || entry.label.toLowerCase().includes(q))
    .slice(0, 8);
}

export function initSearch() {
  const input = document.querySelector('.sidebar__search-input');
  const resultsContainer = document.querySelector('.search-results');
  if (!input || !resultsContainer) return;

  // Build index after a short delay to not block initial render
  setTimeout(buildIndex, 1000);

  input.addEventListener('input', () => {
    const query = input.value.trim();
    const results = search(query);

    if (!query || query.length < 2) {
      resultsContainer.classList.remove('active');
      resultsContainer.innerHTML = '';
      return;
    }

    if (results.length === 0) {
      resultsContainer.classList.add('active');
      resultsContainer.innerHTML = `<div class="search-results__empty">Nenhum resultado para "${query}"</div>`;
      return;
    }

    resultsContainer.classList.add('active');
    resultsContainer.innerHTML = results.map(r => `
      <div class="search-results__item" data-path="${r.path}">
        <span class="search-results__item-section">${r.number}</span>
        ${r.label}
      </div>
    `).join('');

    resultsContainer.querySelectorAll('.search-results__item').forEach(item => {
      item.addEventListener('click', () => {
        navigate(item.dataset.path);
        input.value = '';
        resultsContainer.classList.remove('active');
      });
    });
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sidebar__search')) {
      resultsContainer.classList.remove('active');
    }
  });

  // Close on Escape
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      input.value = '';
      resultsContainer.classList.remove('active');
    }
  });
}
