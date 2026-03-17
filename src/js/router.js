/* ============================================
   EMBER Router
   SPA navigation via hash-based routing
   ============================================ */

const routes = new Map();
let currentPath = null;
let contentEl = null;
let onNavigateCallback = null;

export function registerRoute(path, loader) {
  routes.set(path, loader);
}

export function onNavigate(callback) {
  onNavigateCallback = callback;
}

function getHashPath() {
  const hash = window.location.hash.slice(1); // remove #
  return hash || '/overview';
}

export async function navigate(path, updateHash = true) {
  if (!routes.has(path)) {
    path = '/overview';
  }

  if (path === currentPath) return;
  currentPath = path;

  if (updateHash) {
    window.location.hash = path;
  }

  if (!contentEl) {
    contentEl = document.getElementById('content');
  }

  const loader = routes.get(path);
  try {
    const module = await loader();
    const render = module.default || module;
    const html = render();
    contentEl.innerHTML = html;
    contentEl.classList.remove('page-enter');
    // Force reflow for animation
    void contentEl.offsetWidth;
    contentEl.classList.add('page-enter');
    window.scrollTo(0, 0);

    // Call mount() if the page exports it (for interactive setup)
    if (typeof module.mount === 'function') {
      setTimeout(() => module.mount(), 0);
    }

    if (onNavigateCallback) {
      onNavigateCallback(path);
    }
  } catch (err) {
    console.error(`[EMBER] Failed to load page: ${path}`, err);
    contentEl.innerHTML = `
      <div class="page-header">
        <span class="page-header__section">Erro</span>
        <h1 class="page-header__title">Página não encontrada</h1>
        <p class="page-header__description">Não foi possível carregar a página solicitada.</p>
      </div>
    `;
  }
}

export function initRouter() {
  // Handle hash change (back/forward)
  window.addEventListener('hashchange', () => {
    navigate(getHashPath(), false);
  });

  // Handle click on internal links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="/"]');
    if (!link) return;

    // Ignore modified clicks
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;

    e.preventDefault();
    navigate(link.getAttribute('href'));
  });

  // Load initial route from hash
  navigate(getHashPath(), false);
}

export function getCurrentPath() {
  return currentPath;
}
