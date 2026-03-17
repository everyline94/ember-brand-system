/* ============================================
   EMBER App — Entry Point
   Initializes router, sidebar, and search
   ============================================ */

import { registerRoute, initRouter } from './router.js';
import { initSidebar } from './sidebar.js';
import { initSearch } from './search.js';

// Register all page routes with lazy loading
registerRoute('/overview',      () => import('../pages/overview.js'));
registerRoute('/principles',    () => import('../pages/principles.js'));
registerRoute('/logo',          () => import('../pages/logo.js'));
registerRoute('/colors',        () => import('../pages/colors.js'));
registerRoute('/typography',    () => import('../pages/typography.js'));
registerRoute('/spacing',       () => import('../pages/spacing.js'));
registerRoute('/iconography',   () => import('../pages/iconography.js'));
registerRoute('/atoms',         () => import('../pages/atoms.js'));
registerRoute('/molecules',     () => import('../pages/molecules.js'));
registerRoute('/organisms',     () => import('../pages/organisms.js'));
registerRoute('/accessibility', () => import('../pages/accessibility.js'));
registerRoute('/handoff',       () => import('../pages/handoff.js'));
registerRoute('/downloads',     () => import('../pages/downloads.js'));

// Boot
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initSearch();
  initRouter();
});
