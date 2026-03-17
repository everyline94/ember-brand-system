/* ============================================
   EMBER Design Book — §08 Atoms
   Foundational UI components
   ============================================ */

import { createComponentPage } from '../templates/component-page.js';
import { initCopyButtons } from '../js/helpers.js';

const components = [

  // ── Button ──────────────────────────────────
  {
    name: 'Button',
    badge: 'STABLE',
    description: 'Botões acionam ações ou navegam. Três variantes cobrem todos os níveis de ênfase visual, com suporte para tamanhos, estados desabilitado e carregando.',
    preview: `
      <!-- Variants -->
      <button class="btn btn--primary">Primário</button>
      <button class="btn btn--secondary">Secundário</button>
      <button class="btn btn--ghost">Fantasma</button>

      <!-- Sizes -->
      <button class="btn btn--primary btn--sm">Pequeno</button>
      <button class="btn btn--primary">Padrão</button>
      <button class="btn btn--primary btn--lg">Grande</button>

      <!-- Disabled -->
      <button class="btn btn--primary" disabled>Desabilitado</button>

      <!-- Loading -->
      <button class="btn btn--primary btn--loading">Carregando</button>
    `,
    variants: [
      { name: 'Primary', description: 'Fundo laranja sólido para CTAs principais' },
      { name: 'Secondary', description: 'Estilo com contorno para ações de apoio' },
      { name: 'Ghost', description: 'Sem borda ou preenchimento, para ações terciárias' },
    ],
    props: [
      { name: 'variant', type: 'string', default: '"primary"', description: 'Estilo visual: primary, secondary ou ghost' },
      { name: 'size', type: 'string', default: '"md"', description: 'Tamanho do botão: sm, md ou lg' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Impede a interação e esmaece o botão' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Exibe um spinner e oculta o texto do rótulo' },
    ],
    code: `<!-- Primary button -->
<button class="btn btn--primary">Save changes</button>

<!-- Secondary button -->
<button class="btn btn--secondary">Cancel</button>

<!-- Ghost button, small -->
<button class="btn btn--ghost btn--sm">Learn more</button>

<!-- Disabled button -->
<button class="btn btn--primary" disabled>Submit</button>

<!-- Loading state -->
<button class="btn btn--primary btn--loading">Saving</button>`,
    guidelines: [
      'Use primary para ações principais',
      'Use ghost para ações terciárias',
      'Nunca use mais de um botão primary por seção',
    ],
  },

  // ── Input ───────────────────────────────────
  {
    name: 'Input',
    badge: 'STABLE',
    description: 'Campos de texto coletam dados do usuário. Suportam texto placeholder, estados de erro e grupos rotulados para layouts de formulário.',
    preview: `
      <input class="input" type="text" value="Campo padrão" style="max-width: 220px;" />
      <input class="input" type="text" placeholder="Com placeholder" style="max-width: 220px;" />
      <input class="input input--error" type="text" value="Estado de erro" style="max-width: 220px;" />
      <div class="input-group" style="max-width: 220px;">
        <label class="input-group__label">Endereço de e-mail</label>
        <input class="input" type="email" placeholder="you@example.com" />
      </div>
    `,
    props: [
      { name: 'type', type: 'string', default: '"text"', description: 'Tipo nativo de input HTML' },
      { name: 'placeholder', type: 'string', default: '""', description: 'Texto placeholder exibido quando vazio' },
      { name: 'error', type: 'boolean', default: 'false', description: 'Aplica estilo de borda de erro' },
    ],
    code: `<!-- Default input -->
<input class="input" type="text" placeholder="Enter value" />

<!-- Error state -->
<input class="input input--error" type="text" value="Bad value" />

<!-- Input group with label -->
<div class="input-group">
  <label class="input-group__label">Username</label>
  <input class="input" type="text" placeholder="your-handle" />
</div>`,
  },

  // ── Tag ─────────────────────────────────────
  {
    name: 'Tag',
    badge: 'STABLE',
    description: 'Tags rotulam e categorizam conteúdo com variantes codificadas por cores que mapeiam significados semânticos.',
    preview: `
      <span class="tag tag--default">Default</span>
      <span class="tag tag--primary">Primary</span>
      <span class="tag tag--success">Success</span>
      <span class="tag tag--warning">Warning</span>
      <span class="tag tag--error">Error</span>
    `,
    code: `<span class="tag tag--default">Default</span>
<span class="tag tag--primary">Primary</span>
<span class="tag tag--success">Success</span>
<span class="tag tag--warning">Warning</span>
<span class="tag tag--error">Error</span>`,
  },

  // ── Toggle ──────────────────────────────────
  {
    name: 'Toggle',
    badge: 'STABLE',
    description: 'Um interruptor para configurações binárias liga/desliga. Usa um checkbox visualmente oculto para acessibilidade.',
    preview: `
      <label class="toggle">
        <input class="toggle__input" type="checkbox" />
        <span class="toggle__slider"></span>
      </label>
      <label class="toggle">
        <input class="toggle__input" type="checkbox" checked />
        <span class="toggle__slider"></span>
      </label>
    `,
    code: `<!-- Off state -->
<label class="toggle">
  <input class="toggle__input" type="checkbox" />
  <span class="toggle__slider"></span>
</label>

<!-- On state -->
<label class="toggle">
  <input class="toggle__input" type="checkbox" checked />
  <span class="toggle__slider"></span>
</label>`,
  },

  // ── Badge ───────────────────────────────────
  {
    name: 'Badge',
    badge: 'STABLE',
    description: 'Badges comunicam status ou estágio do ciclo de vida. Rótulos compactos e em maiúsculas com codificação de cores semântica.',
    preview: `
      <span class="badge badge--stable">STABLE</span>
      <span class="badge badge--beta">BETA</span>
      <span class="badge badge--new">NEW</span>
      <span class="badge badge--deprecated">DEPRECATED</span>
    `,
    code: `<span class="badge badge--stable">STABLE</span>
<span class="badge badge--beta">BETA</span>
<span class="badge badge--new">NEW</span>
<span class="badge badge--deprecated">DEPRECATED</span>`,
  },

  // ── Skeleton ────────────────────────────────
  {
    name: 'Skeleton',
    badge: 'BETA',
    description: 'Skeleton loaders indicam que o conteúdo está sendo carregado. Eles espelham a forma do conteúdo esperado para reduzir o tempo de carregamento percebido.',
    preview: `
      <div class="skeleton skeleton--text" style="width: 200px;"></div>
      <div class="skeleton skeleton--title" style="width: 160px;"></div>
      <div class="skeleton skeleton--avatar"></div>
      <div style="background: var(--surface-2); border: 1px solid var(--surface-border); border-radius: var(--radius-lg); padding: var(--space-4); width: 260px; display: flex; flex-direction: column; gap: var(--space-3);">
        <div style="display: flex; align-items: center; gap: var(--space-3);">
          <div class="skeleton skeleton--avatar"></div>
          <div style="flex: 1;">
            <div class="skeleton skeleton--title" style="margin-bottom: var(--space-2);"></div>
            <div class="skeleton skeleton--text" style="width: 80%;"></div>
          </div>
        </div>
        <div class="skeleton skeleton--text"></div>
        <div class="skeleton skeleton--text" style="width: 70%;"></div>
      </div>
    `,
    code: `<!-- Text skeleton -->
<div class="skeleton skeleton--text"></div>

<!-- Title skeleton -->
<div class="skeleton skeleton--title"></div>

<!-- Avatar skeleton -->
<div class="skeleton skeleton--avatar"></div>

<!-- Composed loading card -->
<div style="display: flex; align-items: center; gap: var(--space-3);">
  <div class="skeleton skeleton--avatar"></div>
  <div style="flex: 1;">
    <div class="skeleton skeleton--title"></div>
    <div class="skeleton skeleton--text" style="width: 80%;"></div>
  </div>
</div>`,
  },

  // ── Tooltip ─────────────────────────────────
  {
    name: 'Tooltip',
    badge: 'STABLE',
    description: 'Tooltips revelam informações complementares ao passar o mouse. Aparecem acima do elemento gatilho com uma seta sutil.',
    preview: `
      <div class="tooltip">
        <button class="btn btn--secondary">Passe o mouse</button>
        <span class="tooltip__content">Isto é um tooltip</span>
      </div>
    `,
    code: `<div class="tooltip">
  <button class="btn btn--secondary">Hover me</button>
  <span class="tooltip__content">Helpful context here</span>
</div>`,
  },

];

export default function () {
  const html = createComponentPage({
    section: '§08',
    title: 'Átomos',
    description: 'Os menores blocos de construção da interface EMBER — botões, campos de entrada, tags, toggles, badges, skeletons e tooltips. Cada átomo é autossuficiente e combinável.',
    components,
  });

  // Initialize copy buttons after DOM update
  setTimeout(() => mount(), 0);

  return html;
}

export function mount() {
  const content = document.querySelector('.app__content');
  if (content) {
    initCopyButtons(content);
  }
}
