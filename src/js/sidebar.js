/* ============================================
   EMBER Sidebar
   Render, collapse, active state, mobile toggle
   ============================================ */

import { icons } from './helpers.js';
import { navigate, onNavigate, getCurrentPath } from './router.js';

const NAV_STRUCTURE = [
  {
    title: 'Introdução',
    items: [
      { number: '§01', label: 'Visão Geral', path: '/overview' },
      { number: '§02', label: 'Princípios', path: '/principles' },
    ]
  },
  {
    title: 'Fundamentos',
    items: [
      { number: '§03', label: 'Logo', path: '/logo' },
      { number: '§04', label: 'Cores', path: '/colors' },
      { number: '§05', label: 'Tipografia', path: '/typography' },
      { number: '§06', label: 'Espaçamento', path: '/spacing' },
      { number: '§07', label: 'Iconografia', path: '/iconography' },
    ]
  },
  {
    title: 'Componentes',
    items: [
      { number: '§08', label: 'Átomos', path: '/atoms' },
      { number: '§09', label: 'Moléculas', path: '/molecules' },
      { number: '§10', label: 'Organismos', path: '/organisms' },
    ]
  },
  {
    title: 'Recursos',
    items: [
      { number: '§11', label: 'Acessibilidade', path: '/accessibility' },
      { number: '§12', label: 'Handoff', path: '/handoff' },
      { number: '§13', label: 'Downloads', path: '/downloads' },
    ]
  }
];

export function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const overlay = document.getElementById('sidebar-overlay');

  // Render nav
  sidebar.querySelector('.sidebar__nav').innerHTML = renderNav();

  // Active state on navigate
  onNavigate((path) => {
    updateActiveLink(sidebar, path);
    closeMobile(sidebar, overlay, mobileBtn);
  });

  // Set initial active
  updateActiveLink(sidebar, getCurrentPath() || '/overview');

  // Group collapse
  sidebar.querySelectorAll('.sidebar__group-title').forEach(title => {
    title.addEventListener('click', () => {
      title.parentElement.classList.toggle('collapsed');
    });
  });

  // Nav link clicks
  sidebar.querySelectorAll('.sidebar__link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.getAttribute('href'));
    });
  });

  // Mobile toggle
  mobileBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
      closeMobile(sidebar, overlay, mobileBtn);
    } else {
      openMobile(sidebar, overlay, mobileBtn);
    }
  });

  overlay.addEventListener('click', () => {
    closeMobile(sidebar, overlay, mobileBtn);
  });
}

function renderNav() {
  return NAV_STRUCTURE.map(group => `
    <div class="sidebar__group">
      <div class="sidebar__group-title">
        ${group.title}
        <span class="sidebar__group-chevron">${icons.chevronDown}</span>
      </div>
      <div class="sidebar__group-items">
        ${group.items.map(item => `
          <a href="${item.path}" class="sidebar__link" data-path="${item.path}">
            <span class="sidebar__link-number">${item.number}</span>
            ${item.label}
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function updateActiveLink(sidebar, path) {
  sidebar.querySelectorAll('.sidebar__link').forEach(link => {
    link.classList.toggle('active', link.dataset.path === path);
  });
}

function openMobile(sidebar, overlay, btn) {
  sidebar.classList.add('open');
  overlay.classList.add('active');
  btn.innerHTML = icons.close;
}

function closeMobile(sidebar, overlay, btn) {
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  btn.innerHTML = icons.menu;
}

// Export for search
export { NAV_STRUCTURE };
