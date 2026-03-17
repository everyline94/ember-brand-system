/* ============================================
   EMBER Design Book — Component Page Template
   Reusable template for component documentation
   ============================================ */

import { renderCodeBlock, escapeHtml, slugify } from '../js/helpers.js';

/**
 * Creates a component documentation page.
 *
 * @param {Object} config
 * @param {string} config.section   — Section label, e.g. "§08"
 * @param {string} config.title     — Page title, e.g. "Atoms"
 * @param {string} config.description
 * @param {Array}  config.components — Array of component definitions
 */
export function createComponentPage(config) {
  const { section, title, description, components } = config;

  const componentCards = components.map(comp => renderComponentCard(comp)).join(`
    <hr style="border: none; height: 1px; background: var(--surface-border); margin: var(--space-10) 0;" />
  `);

  return `
    <style>
      .component-preview {
        background: var(--surface-1);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-4);
        align-items: center;
      }

      .component-card {
        margin-bottom: var(--space-10);
      }

      .component-card__header {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        margin-bottom: var(--space-3);
      }

      .component-card__name {
        font-family: var(--font-mono);
        font-size: var(--font-size-2xl);
        font-weight: var(--font-weight-bold);
        color: var(--color-text);
      }

      .component-card__description {
        font-family: var(--font-sans);
        font-size: var(--font-size-base);
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
        margin-bottom: var(--space-6);
      }

      .component-section {
        margin-bottom: var(--space-6);
      }

      .component-section__title {
        font-family: var(--font-mono);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semibold);
        text-transform: uppercase;
        letter-spacing: var(--tracking-wider);
        color: var(--color-text-muted);
        margin-bottom: var(--space-3);
      }

      .component-variants-list {
        list-style: none;
        padding: 0;
      }

      .component-variants-list li {
        padding: var(--space-2) 0;
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);
        font-family: var(--font-sans);
        border-bottom: 1px solid var(--surface-border);
      }

      .component-variants-list li:last-child {
        border-bottom: none;
      }

      .component-variants-list strong {
        font-family: var(--font-mono);
        color: var(--color-text);
        font-weight: var(--font-weight-medium);
      }

      .component-props-table {
        width: 100%;
        border-collapse: collapse;
        font-size: var(--font-size-sm);
      }

      .component-props-table th {
        text-align: left;
        font-family: var(--font-mono);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-semibold);
        text-transform: uppercase;
        letter-spacing: var(--tracking-wider);
        color: var(--color-text-muted);
        padding: var(--space-3) var(--space-4);
        border-bottom: 1px solid var(--surface-border);
      }

      .component-props-table td {
        padding: var(--space-3) var(--space-4);
        border-bottom: 1px solid var(--surface-border);
        color: var(--color-text-secondary);
        font-family: var(--font-sans);
      }

      .component-props-table td:first-child {
        font-family: var(--font-mono);
        color: var(--color-primary);
        font-weight: var(--font-weight-medium);
      }

      .component-props-table td:nth-child(2) {
        font-family: var(--font-mono);
        color: var(--color-orange-300);
      }

      .component-props-table td:nth-child(3) {
        font-family: var(--font-mono);
        color: var(--color-text-muted);
      }

      .component-props-table tr:hover td {
        background: var(--surface-2);
      }

      .component-guidelines {
        list-style: none;
        padding: 0;
      }

      .component-guidelines li {
        padding: var(--space-2) 0;
        padding-left: var(--space-4);
        position: relative;
        color: var(--color-text-secondary);
        font-family: var(--font-sans);
        font-size: var(--font-size-sm);
        line-height: var(--line-height-relaxed);
      }

      .component-guidelines li::before {
        content: "\\2022";
        position: absolute;
        left: 0;
        color: var(--color-primary);
        font-weight: var(--font-weight-bold);
      }
    </style>

    <div class="page-header">
      <span class="page-header__section">${escapeHtml(section)} Componentes</span>
      <h1 class="page-header__title">${escapeHtml(title)}</h1>
      <p class="page-header__description">${escapeHtml(description)}</p>
    </div>

    ${componentCards}
  `;
}

function renderBadge(badge) {
  const variant = badge.toLowerCase();
  return `<span class="badge badge--${escapeHtml(variant)}">${escapeHtml(badge)}</span>`;
}

function renderComponentCard(comp) {
  const sections = [];

  // Preview
  sections.push(`
    <div class="component-section">
      <div class="component-section__title">Pré-visualização</div>
      <div class="component-preview">
        ${comp.preview}
      </div>
    </div>
  `);

  // Variants
  if (comp.variants && comp.variants.length > 0) {
    const items = comp.variants.map(v =>
      `<li><strong>${escapeHtml(v.name)}</strong> — ${escapeHtml(v.description)}</li>`
    ).join('');
    sections.push(`
      <div class="component-section">
        <div class="component-section__title">Variantes</div>
        <ul class="component-variants-list">${items}</ul>
      </div>
    `);
  }

  // Props
  if (comp.props && comp.props.length > 0) {
    const rows = comp.props.map(p => `
      <tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.type)}</td>
        <td>${escapeHtml(p.default)}</td>
        <td>${escapeHtml(p.description)}</td>
      </tr>
    `).join('');
    sections.push(`
      <div class="component-section">
        <div class="component-section__title">Propriedades</div>
        <table class="component-props-table">
          <thead>
            <tr>
              <th>Propriedade</th>
              <th>Tipo</th>
              <th>Padrão</th>
              <th>Descrição</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `);
  }

  // Code
  if (comp.code) {
    sections.push(`
      <div class="component-section">
        <div class="component-section__title">Código</div>
        ${renderCodeBlock(comp.code, 'html')}
      </div>
    `);
  }

  // Guidelines
  if (comp.guidelines && comp.guidelines.length > 0) {
    const items = comp.guidelines.map(g =>
      `<li>${escapeHtml(g)}</li>`
    ).join('');
    sections.push(`
      <div class="component-section">
        <div class="component-section__title">Diretrizes</div>
        <ul class="component-guidelines">${items}</ul>
      </div>
    `);
  }

  return `
    <div class="component-card" id="${slugify(comp.name)}">
      <div class="component-card__header">
        <h3 class="component-card__name">${escapeHtml(comp.name)}</h3>
        ${comp.badge ? renderBadge(comp.badge) : ''}
      </div>
      <p class="component-card__description">${escapeHtml(comp.description)}</p>
      ${sections.join('')}
    </div>
  `;
}
