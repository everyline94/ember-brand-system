/* ============================================
   EMBER Design Book — §09 Molecules
   Compound components built from atoms
   ============================================ */

import { createComponentPage } from '../templates/component-page.js';
import { renderCodeBlock, escapeHtml } from '../js/helpers.js';

const icons = {
  checkCircle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
  alertTriangle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
  xCircle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
  info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
  chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
};

/* ── Card styles ── */
const cardStyles = `
  <style>
    .preview-card {
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: border-color var(--duration-fast) var(--ease-default),
                  box-shadow var(--duration-fast) var(--ease-default);
    }
    .preview-card--interactive {
      cursor: pointer;
    }
    .preview-card--interactive:hover {
      border-color: var(--surface-border-hover);
      box-shadow: var(--shadow-md);
    }
    .preview-card__header {
      padding: var(--space-4) var(--space-6);
      border-bottom: 1px solid var(--surface-border);
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text);
    }
    .preview-card__body {
      padding: var(--space-6);
      font-family: var(--font-sans);
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
    .preview-card__footer {
      padding: var(--space-4) var(--space-6);
      border-top: 1px solid var(--surface-border);
      font-family: var(--font-sans);
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
    }
  </style>
`;

/* ── Alert styles ── */
const alertStyles = `
  <style>
    .preview-alert {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
      padding: var(--space-4) var(--space-5);
      border-radius: var(--radius-md);
      border: 1px solid;
      font-family: var(--font-sans);
      margin-bottom: var(--space-4);
    }
    .preview-alert:last-child {
      margin-bottom: 0;
    }
    .preview-alert--success {
      background: var(--color-success-muted);
      border-color: rgba(34, 197, 94, 0.25);
      color: var(--color-success);
    }
    .preview-alert--warning {
      background: var(--color-warning-muted);
      border-color: rgba(234, 179, 8, 0.25);
      color: var(--color-warning);
    }
    .preview-alert--error {
      background: var(--color-error-muted);
      border-color: rgba(239, 68, 68, 0.25);
      color: var(--color-error);
    }
    .preview-alert--info {
      background: var(--color-info-muted);
      border-color: rgba(59, 130, 246, 0.25);
      color: var(--color-info);
    }
    .preview-alert__icon {
      flex-shrink: 0;
      margin-top: 1px;
    }
    .preview-alert__content {
      flex: 1;
    }
    .preview-alert__title {
      font-weight: var(--font-weight-semibold);
      font-size: var(--font-size-sm);
      margin-bottom: var(--space-1);
    }
    .preview-alert__message {
      font-size: var(--font-size-sm);
      opacity: 0.85;
      line-height: var(--line-height-relaxed);
    }
  </style>
`;

/* ── Tabs styles ── */
const tabsStyles = `
  <style>
    .preview-tabs__list {
      display: flex;
      border-bottom: 1px solid var(--surface-border);
      gap: 0;
    }
    .preview-tabs__tab {
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-muted);
      padding: var(--space-3) var(--space-5);
      border: none;
      background: none;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      transition: color var(--duration-fast) var(--ease-default),
                  border-color var(--duration-fast) var(--ease-default);
    }
    .preview-tabs__tab:hover {
      color: var(--color-text-secondary);
    }
    .preview-tabs__tab--active {
      color: var(--color-primary);
      border-bottom-color: var(--color-primary);
    }
    .preview-tabs__panel {
      display: none;
      padding: var(--space-6);
      font-family: var(--font-sans);
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
    .preview-tabs__panel--active {
      display: block;
    }
  </style>
`;

/* ── Accordion styles ── */
const accordionStyles = `
  <style>
    .preview-accordion__item {
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-md);
      margin-bottom: var(--space-3);
      overflow: hidden;
      background: var(--surface-2);
    }
    .preview-accordion__item:last-child {
      margin-bottom: 0;
    }
    .preview-accordion__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: var(--space-4) var(--space-5);
      background: none;
      border: none;
      cursor: pointer;
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text);
      transition: background var(--duration-fast) var(--ease-default);
    }
    .preview-accordion__trigger:hover {
      background: var(--surface-3);
    }
    .preview-accordion__icon {
      color: var(--color-text-muted);
      transition: transform var(--duration-fast) var(--ease-default);
    }
    .preview-accordion__item--open .preview-accordion__icon {
      transform: rotate(180deg);
    }
    .preview-accordion__content {
      display: none;
      padding: 0 var(--space-5) var(--space-5);
      font-family: var(--font-sans);
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
    .preview-accordion__item--open .preview-accordion__content {
      display: block;
    }
  </style>
`;

/* ── Stat styles ── */
const statStyles = `
  <style>
    .preview-stat {
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      padding: var(--space-6);
      text-align: center;
    }
    .preview-stat__value {
      font-family: var(--font-mono);
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-primary);
      line-height: var(--line-height-tight);
      margin-bottom: var(--space-2);
    }
    .preview-stat__label {
      font-family: var(--font-sans);
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
    }
  </style>
`;

export default function () {
  return createComponentPage({
    section: '§09',
    title: 'Moléculas',
    description: 'Componentes compostos formados a partir de átomos. Moléculas combinam elementos simples em padrões de UI funcionais.',

    components: [
      /* ── Card ── */
      {
        name: 'Card',
        badge: 'STABLE',
        description: 'Um contêiner para agrupar conteúdo relacionado com seções opcionais de cabeçalho, corpo e rodapé.',
        preview: `
          ${cardStyles}
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); width: 100%;">
            <!-- Basic card -->
            <div class="preview-card">
              <div class="preview-card__header">Cabeçalho do Card</div>
              <div class="preview-card__body">
                Este é o corpo do card com conteúdo descritivo que explica o propósito deste card.
              </div>
              <div class="preview-card__footer">Atualizado há 2 horas</div>
            </div>
            <!-- Card without footer -->
            <div class="preview-card">
              <div class="preview-card__header">Sem Rodapé</div>
              <div class="preview-card__body">
                Cards podem omitir a seção de rodapé quando metadados adicionais não são necessários.
              </div>
            </div>
            <!-- Interactive card -->
            <div class="preview-card preview-card--interactive">
              <div class="preview-card__header">Card Interativo</div>
              <div class="preview-card__body">
                Este card possui estados de hover e foco. Use a classe modificadora <code>--interactive</code>.
              </div>
              <div class="preview-card__footer">Clique para navegar →</div>
            </div>
          </div>
        `,
        props: [
          { name: 'interactive', type: 'boolean', default: 'false', description: 'Habilita estados de hover e foco para cards clicáveis' },
        ],
        code: `<div class="card">
  <div class="card__header">Título do Card</div>
  <div class="card__body">
    Conteúdo do card aqui.
  </div>
  <div class="card__footer">Informações do rodapé</div>
</div>

<!-- Interactive card -->
<div class="card card--interactive">
  <div class="card__header">Card Clicável</div>
  <div class="card__body">
    Este card responde a hover e foco.
  </div>
</div>`,
        guidelines: [
          'Use cards para agrupar conteúdo relacionado',
          'Mantenha o conteúdo do card conciso',
        ],
      },

      /* ── Alert ── */
      {
        name: 'Alert',
        badge: 'STABLE',
        description: 'Mensagens de feedback contextual para ações do usuário e eventos do sistema. Disponível em quatro variantes semânticas.',
        preview: `
          ${alertStyles}
          <div style="width: 100%;">
            <div class="preview-alert preview-alert--success">
              <span class="preview-alert__icon">${icons.checkCircle}</span>
              <div class="preview-alert__content">
                <div class="preview-alert__title">Sucesso</div>
                <div class="preview-alert__message">Suas alterações foram salvas com sucesso.</div>
              </div>
            </div>
            <div class="preview-alert preview-alert--warning">
              <span class="preview-alert__icon">${icons.alertTriangle}</span>
              <div class="preview-alert__content">
                <div class="preview-alert__title">Aviso</div>
                <div class="preview-alert__message">Esta ação não pode ser desfeita. Por favor, revise antes de continuar.</div>
              </div>
            </div>
            <div class="preview-alert preview-alert--error">
              <span class="preview-alert__icon">${icons.xCircle}</span>
              <div class="preview-alert__content">
                <div class="preview-alert__title">Erro</div>
                <div class="preview-alert__message">Algo deu errado. Por favor, tente novamente ou entre em contato com o suporte.</div>
              </div>
            </div>
            <div class="preview-alert preview-alert--info">
              <span class="preview-alert__icon">${icons.info}</span>
              <div class="preview-alert__content">
                <div class="preview-alert__title">Informação</div>
                <div class="preview-alert__message">Uma nova versão está disponível. Atualize para obter.</div>
              </div>
            </div>
          </div>
        `,
        code: `<div class="alert alert--success">
  <span class="alert__icon"><!-- checkCircle SVG --></span>
  <div class="alert__content">
    <div class="alert__title">Sucesso</div>
    <div class="alert__message">Suas alterações foram salvas.</div>
  </div>
</div>

<div class="alert alert--warning">
  <span class="alert__icon"><!-- alertTriangle SVG --></span>
  <div class="alert__content">
    <div class="alert__title">Aviso</div>
    <div class="alert__message">Prossiga com cautela.</div>
  </div>
</div>

<div class="alert alert--error">
  <span class="alert__icon"><!-- xCircle SVG --></span>
  <div class="alert__content">
    <div class="alert__title">Erro</div>
    <div class="alert__message">Algo deu errado.</div>
  </div>
</div>

<div class="alert alert--info">
  <span class="alert__icon"><!-- info SVG --></span>
  <div class="alert__content">
    <div class="alert__title">Informação</div>
    <div class="alert__message">Uma nova versão está disponível.</div>
  </div>
</div>`,
      },

      /* ── Tabs ── */
      {
        name: 'Tabs',
        badge: 'STABLE',
        description: 'Organize conteúdo em painéis alternáveis. Apenas um painel é visível por vez.',
        preview: `
          ${tabsStyles}
          <div style="width: 100%; background: var(--surface-2); border: 1px solid var(--surface-border); border-radius: var(--radius-md); overflow: hidden;">
            <div class="preview-tabs__list">
              <button class="preview-tabs__tab preview-tabs__tab--active">Pré-visualização</button>
              <button class="preview-tabs__tab">Código</button>
              <button class="preview-tabs__tab">Diretrizes</button>
            </div>
            <div class="preview-tabs__panel preview-tabs__panel--active">
              Este é o painel de <strong style="color: var(--color-text);">Pré-visualização</strong>. Ele exibe uma renderização ao vivo do componente em seu estado padrão. Alterne as abas para ver exemplos de código e diretrizes de uso.
            </div>
            <div class="preview-tabs__panel">
              O conteúdo do painel de código apareceria aqui.
            </div>
            <div class="preview-tabs__panel">
              O conteúdo do painel de diretrizes apareceria aqui.
            </div>
          </div>
        `,
        code: `<div class="tabs">
  <div class="tabs__list" role="tablist">
    <button class="tabs__tab tabs__tab--active" role="tab" aria-selected="true">Pré-visualização</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Código</button>
    <button class="tabs__tab" role="tab" aria-selected="false">Diretrizes</button>
  </div>
  <div class="tabs__panel tabs__panel--active" role="tabpanel">
    Conteúdo da pré-visualização aqui.
  </div>
  <div class="tabs__panel" role="tabpanel" hidden>
    Conteúdo do código aqui.
  </div>
  <div class="tabs__panel" role="tabpanel" hidden>
    Conteúdo das diretrizes aqui.
  </div>
</div>`,
      },

      /* ── Accordion ── */
      {
        name: 'Accordion',
        badge: 'BETA',
        description: 'Seções de conteúdo recolhíveis para revelação progressiva de informações.',
        preview: `
          ${accordionStyles}
          <div style="width: 100%;">
            <div class="preview-accordion__item preview-accordion__item--open">
              <button class="preview-accordion__trigger">
                O que é o EMBER?
                <span class="preview-accordion__icon">${icons.chevronDown}</span>
              </button>
              <div class="preview-accordion__content">
                EMBER é um design system com tema escuro ancorado por uma paleta laranja quente sobre uma base neutra profunda. Ele fornece tokens, componentes e padrões para construir interfaces coesas.
              </div>
            </div>
            <div class="preview-accordion__item">
              <button class="preview-accordion__trigger">
                Como faço para instalar?
                <span class="preview-accordion__icon">${icons.chevronDown}</span>
              </button>
              <div class="preview-accordion__content">
                Importe o arquivo CSS de design tokens e referencie as propriedades customizadas em suas folhas de estilo.
              </div>
            </div>
            <div class="preview-accordion__item">
              <button class="preview-accordion__trigger">
                É acessível?
                <span class="preview-accordion__icon">${icons.chevronDown}</span>
              </button>
              <div class="preview-accordion__content">
                Sim. Todos os componentes atendem aos padrões WCAG AA de contraste e incluem atributos ARIA adequados.
              </div>
            </div>
          </div>
        `,
        code: `<div class="accordion">
  <div class="accordion__item accordion__item--open">
    <button class="accordion__trigger" aria-expanded="true">
      O que é o EMBER?
      <span class="accordion__icon"><!-- chevronDown SVG --></span>
    </button>
    <div class="accordion__content" role="region">
      EMBER é um design system com tema escuro...
    </div>
  </div>
  <div class="accordion__item">
    <button class="accordion__trigger" aria-expanded="false">
      Como faço para instalar?
      <span class="accordion__icon"><!-- chevronDown SVG --></span>
    </button>
    <div class="accordion__content" role="region" hidden>
      Importe o arquivo CSS de design tokens...
    </div>
  </div>
</div>`,
      },

      /* ── Stat ── */
      {
        name: 'Stat',
        badge: 'STABLE',
        description: 'Uma exibição compacta para métricas e números-chave. Use em dashboards e seções de resumo.',
        preview: `
          ${statStyles}
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); width: 100%;">
            <div class="preview-stat">
              <div class="preview-stat__value">120+</div>
              <div class="preview-stat__label">Design Tokens</div>
            </div>
            <div class="preview-stat">
              <div class="preview-stat__value">15</div>
              <div class="preview-stat__label">Componentes</div>
            </div>
            <div class="preview-stat">
              <div class="preview-stat__value">AA</div>
              <div class="preview-stat__label">Nível WCAG</div>
            </div>
          </div>
        `,
        code: `<div class="stat-group">
  <div class="stat">
    <div class="stat__value">120+</div>
    <div class="stat__label">Design Tokens</div>
  </div>
  <div class="stat">
    <div class="stat__value">15</div>
    <div class="stat__label">Componentes</div>
  </div>
  <div class="stat">
    <div class="stat__value">AA</div>
    <div class="stat__label">Nível WCAG</div>
  </div>
</div>`,
      },
    ],
  });
}
