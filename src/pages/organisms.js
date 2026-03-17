/* ============================================
   EMBER Design Book — §10 Organisms
   Complex components composed from molecules
   ============================================ */

import { createComponentPage } from '../templates/component-page.js';
import { renderCodeBlock, escapeHtml } from '../js/helpers.js';

/* ── Navbar styles ── */
const navbarStyles = `
  <style>
    .preview-navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-4) var(--space-6);
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      width: 100%;
    }
    .preview-navbar__brand {
      font-family: var(--font-mono);
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-bold);
      color: var(--color-primary);
      letter-spacing: var(--tracking-wide);
      text-transform: uppercase;
    }
    .preview-navbar__links {
      display: flex;
      align-items: center;
      gap: var(--space-6);
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .preview-navbar__link {
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-secondary);
      text-decoration: none;
      transition: color var(--duration-fast) var(--ease-default);
      cursor: pointer;
    }
    .preview-navbar__link:hover {
      color: var(--color-primary);
    }
  </style>
`;

/* ── Hero styles ── */
const heroStyles = `
  <style>
    .preview-hero {
      text-align: center;
      padding: var(--space-16) var(--space-8);
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      width: 100%;
    }
    .preview-hero__title {
      font-family: var(--font-mono);
      font-size: var(--font-size-5xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text);
      line-height: var(--line-height-tight);
      letter-spacing: var(--tracking-tight);
      margin-bottom: var(--space-4);
    }
    .preview-hero__title span {
      color: var(--color-primary);
    }
    .preview-hero__subtitle {
      font-family: var(--font-sans);
      font-size: var(--font-size-lg);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
      max-width: 540px;
      margin: 0 auto var(--space-8);
    }
    .preview-hero__actions {
      display: flex;
      justify-content: center;
      gap: var(--space-4);
    }
    .preview-hero__btn {
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      padding: var(--space-3) var(--space-6);
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      cursor: pointer;
      transition: background var(--duration-fast) var(--ease-default),
                  border-color var(--duration-fast) var(--ease-default);
      text-decoration: none;
    }
    .preview-hero__btn--primary {
      background: var(--color-primary);
      color: var(--color-text-inverse);
      border-color: var(--color-primary);
    }
    .preview-hero__btn--primary:hover {
      background: var(--color-primary-hover);
      border-color: var(--color-primary-hover);
    }
    .preview-hero__btn--secondary {
      background: transparent;
      color: var(--color-text-secondary);
      border-color: var(--surface-border);
    }
    .preview-hero__btn--secondary:hover {
      border-color: var(--surface-border-hover);
      color: var(--color-text);
    }
  </style>
`;

/* ── Footer styles ── */
const footerStyles = `
  <style>
    .preview-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-6);
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      width: 100%;
    }
    .preview-footer__copy {
      font-family: var(--font-sans);
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
    }
    .preview-footer__links {
      display: flex;
      align-items: center;
      gap: var(--space-6);
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .preview-footer__link {
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      text-decoration: none;
      transition: color var(--duration-fast) var(--ease-default);
      cursor: pointer;
    }
    .preview-footer__link:hover {
      color: var(--color-primary);
    }
  </style>
`;

export default function () {
  return createComponentPage({
    section: '§10',
    title: 'Organismos',
    description: 'Regiões de UI complexas e autossuficientes compostas por moléculas e átomos. Organismos formam as seções distintas de uma página.',

    components: [
      /* ── Navbar ── */
      {
        name: 'Navbar',
        badge: 'STABLE',
        description: 'A barra de navegação principal. Exibe a marca e os links de navegação de nível superior.',
        preview: `
          ${navbarStyles}
          <div class="preview-navbar">
            <div class="preview-navbar__brand">EMBER</div>
            <nav>
              <ul class="preview-navbar__links">
                <li><a class="preview-navbar__link" href="#">Documentação</a></li>
                <li><a class="preview-navbar__link" href="#">Componentes</a></li>
                <li><a class="preview-navbar__link" href="#">GitHub</a></li>
              </ul>
            </nav>
          </div>
        `,
        props: [
          { name: 'brand', type: 'string', default: '"EMBER"', description: 'Nome da marca exibido à esquerda' },
          { name: 'links', type: 'array', default: '[]', description: 'Array de objetos de link de navegação com label e href' },
        ],
        code: `<nav class="navbar">
  <div class="navbar__brand">EMBER</div>
  <ul class="navbar__links">
    <li><a class="navbar__link" href="/docs">Documentação</a></li>
    <li><a class="navbar__link" href="/components">Componentes</a></li>
    <li><a class="navbar__link" href="https://github.com">GitHub</a></li>
  </ul>
</nav>`,
        guidelines: [
          'Sempre inclua a marca',
          'Mantenha os itens de navegação abaixo de 6',
        ],
      },

      /* ── Hero ── */
      {
        name: 'Hero',
        badge: 'STABLE',
        description: 'Uma seção de banner proeminente usada no topo de landing pages para apresentar o produto ou recurso.',
        preview: `
          ${heroStyles}
          <div class="preview-hero">
            <h1 class="preview-hero__title">Construa com <span>EMBER</span></h1>
            <p class="preview-hero__subtitle">
              Um design system com tema escuro e acentos laranja quentes, feito para desenvolvedores que se preocupam com qualidade e consistência.
            </p>
            <div class="preview-hero__actions">
              <a class="preview-hero__btn preview-hero__btn--primary" href="#">Começar</a>
              <a class="preview-hero__btn preview-hero__btn--secondary" href="#">Documentação</a>
            </div>
          </div>
        `,
        code: `<section class="hero">
  <h1 class="hero__title">Construa com <span>EMBER</span></h1>
  <p class="hero__subtitle">
    Um design system com tema escuro e acentos laranja quentes,
    feito para desenvolvedores que se preocupam com qualidade e consistência.
  </p>
  <div class="hero__actions">
    <a class="btn btn--primary" href="/get-started">Começar</a>
    <a class="btn btn--secondary" href="/docs">Documentação</a>
  </div>
</section>`,
      },

      /* ── Footer ── */
      {
        name: 'Footer',
        badge: 'STABLE',
        description: 'O rodapé da página com informações de direitos autorais e links de navegação complementares.',
        preview: `
          ${footerStyles}
          <div class="preview-footer">
            <span class="preview-footer__copy">&copy; 2026 EMBER Design System</span>
            <nav>
              <ul class="preview-footer__links">
                <li><a class="preview-footer__link" href="#">GitHub</a></li>
                <li><a class="preview-footer__link" href="#">Documentação</a></li>
                <li><a class="preview-footer__link" href="#">Licença</a></li>
              </ul>
            </nav>
          </div>
        `,
        code: `<footer class="footer">
  <span class="footer__copy">&copy; 2026 EMBER Design System</span>
  <nav>
    <ul class="footer__links">
      <li><a class="footer__link" href="https://github.com">GitHub</a></li>
      <li><a class="footer__link" href="/docs">Documentação</a></li>
      <li><a class="footer__link" href="/license">Licença</a></li>
    </ul>
  </nav>
</footer>`,
      },
    ],
  });
}
