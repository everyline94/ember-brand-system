/* ============================================
   EMBER Design Book — §12 Handoff para Desenvolvedores
   Guia de implementação, tokens, nomenclatura, uso
   ============================================ */

import { renderCodeBlock } from '../js/helpers.js';

export default function handoff() {
  return `
    <div class="page-header">
      <span class="page-header__section">§12 Handoff</span>
      <h1 class="page-header__title">Handoff para Desenvolvedores</h1>
      <p class="page-header__description">
        Tudo o que você precisa para implementar o EMBER no seu projeto
      </p>
    </div>

    <!-- Getting Started -->
    <section class="section">
      <h2 class="section__title">Primeiros Passos</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Três passos para começar a usar o EMBER em qualquer projeto.
      </p>
      <div style="display: flex; flex-direction: column; gap: var(--space-6);">
        <!-- Step 1 -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; gap: var(--space-5); align-items: flex-start;
        ">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 32px; height: 32px; flex-shrink: 0;
            background: var(--color-primary);
            color: var(--surface-base);
            border-radius: var(--radius-full);
            font-family: var(--font-mono);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-bold);
          ">1</span>
          <div style="flex: 1; min-width: 0;">
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">Vincule os arquivos CSS</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0 0 var(--space-4) 0;">
              Inclua as definições de tokens, estilos base e qualquer CSS de componente que você precisar.
            </p>
            ${renderCodeBlock(`<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/components.css">`, 'html')}
          </div>
        </div>
        <!-- Step 2 -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; gap: var(--space-5); align-items: flex-start;
        ">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 32px; height: 32px; flex-shrink: 0;
            background: var(--color-primary);
            color: var(--surface-base);
            border-radius: var(--radius-full);
            font-family: var(--font-mono);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-bold);
          ">2</span>
          <div style="flex: 1; min-width: 0;">
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">Adicione as Google Fonts</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0 0 var(--space-4) 0;">
              Carregue JetBrains Mono (títulos &amp; código) e IBM Plex Sans (texto do corpo).
            </p>
            ${renderCodeBlock(`<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">`, 'html')}
          </div>
        </div>
        <!-- Step 3 -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; gap: var(--space-5); align-items: flex-start;
        ">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 32px; height: 32px; flex-shrink: 0;
            background: var(--color-primary);
            color: var(--surface-base);
            border-radius: var(--radius-full);
            font-family: var(--font-mono);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-bold);
          ">3</span>
          <div style="flex: 1; min-width: 0;">
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">Comece a usar as classes</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0 0 var(--space-4) 0;">
              Aplique as classes de componentes do EMBER e estilos baseados em tokens ao seu markup.
            </p>
            ${renderCodeBlock(`<button class="btn btn--primary">Get Started</button>
<div class="card">
  <h2 class="card__title">Hello EMBER</h2>
  <p class="card__body">Ready to build.</p>
</div>`, 'html')}
          </div>
        </div>
      </div>
    </section>

    <!-- Using Tokens -->
    <section class="section">
      <h2 class="section__title">Usando Tokens</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Todas as decisões de design no EMBER são armazenadas em <code>tokens.css</code> como propriedades customizadas CSS.
        Nunca codifique cores, espaçamentos ou valores de tipografia diretamente — sempre referencie o token.
      </p>
      ${renderCodeBlock(`.my-component {
  background: var(--surface-2);
  color: var(--color-text);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  border: 1px solid var(--surface-border);
  transition: background var(--duration-fast) var(--ease-default);
}`, 'css')}
    </section>

    <!-- Naming Convention -->
    <section class="section">
      <h2 class="section__title">Convenção de Nomenclatura</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Os nomes dos tokens seguem o padrão <code>--{categoria}-{propriedade}-{variante}</code>. Isso torna
        os tokens previsíveis e fáceis de descobrir.
      </p>
      <table>
        <thead>
          <tr>
            <th>Categoria</th>
            <th>Token de Exemplo</th>
            <th>Descrição</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>color</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--color-primary</td>
            <td style="color: var(--color-text-secondary);">Cores da marca e semânticas</td>
          </tr>
          <tr>
            <td><code>font</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--font-size-lg</td>
            <td style="color: var(--color-text-secondary);">Famílias de fontes, tamanhos, pesos, alturas de linha</td>
          </tr>
          <tr>
            <td><code>space</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--space-4</td>
            <td style="color: var(--color-text-secondary);">Escala de espaçamento (base-4: 4px, 8px, 12px, 16px ...)</td>
          </tr>
          <tr>
            <td><code>radius</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--radius-md</td>
            <td style="color: var(--color-text-secondary);">Valores de border radius (sm, md, lg, full)</td>
          </tr>
          <tr>
            <td><code>shadow</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--shadow-md</td>
            <td style="color: var(--color-text-secondary);">Sombras de elevação e profundidade</td>
          </tr>
          <tr>
            <td><code>z</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--z-modal</td>
            <td style="color: var(--color-text-secondary);">Camadas de z-index (base, dropdown, modal, toast)</td>
          </tr>
          <tr>
            <td><code>surface</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--surface-2</td>
            <td style="color: var(--color-text-secondary);">Camadas de superfície de fundo e bordas</td>
          </tr>
          <tr>
            <td><code>motion</code></td>
            <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);">--duration-fast</td>
            <td style="color: var(--color-text-secondary);">Durações de transição e funções de easing</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- Component Usage -->
    <section class="section">
      <h2 class="section__title">Uso de Componentes</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Cada componente é uma estrutura HTML simples estilizada com classes do EMBER. Nenhum framework JavaScript é necessário.
      </p>

      <!-- Button -->
      <div style="margin-bottom: var(--space-8);">
        <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin-bottom: var(--space-4);">Botão</h3>
        <div style="
          display: flex; gap: var(--space-4); flex-wrap: wrap; align-items: center;
          padding: var(--space-6);
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        ">
          <button class="btn btn--primary">Primary</button>
          <button class="btn btn--secondary">Secondary</button>
          <button class="btn btn--ghost">Ghost</button>
        </div>
        ${renderCodeBlock(`<button class="btn btn--primary">Primary</button>
<button class="btn btn--secondary">Secondary</button>
<button class="btn btn--ghost">Ghost</button>`, 'html')}
      </div>

      <!-- Card -->
      <div style="margin-bottom: var(--space-8);">
        <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin-bottom: var(--space-4);">Cartão</h3>
        ${renderCodeBlock(`<div class="card">
  <h3 class="card__title">Card Title</h3>
  <p class="card__body">
    Card content goes here. Use cards for grouping related information.
  </p>
  <div class="card__footer">
    <button class="btn btn--primary">Action</button>
  </div>
</div>`, 'html')}
      </div>

      <!-- Alert -->
      <div>
        <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin-bottom: var(--space-4);">Alerta</h3>
        ${renderCodeBlock(`<div class="alert alert--info" role="alert">
  <svg class="alert__icon"><!-- info icon --></svg>
  <div class="alert__content">
    <strong class="alert__title">Heads up</strong>
    <p class="alert__message">This is an informational alert.</p>
  </div>
</div>

<div class="alert alert--success" role="alert">
  <svg class="alert__icon"><!-- check icon --></svg>
  <div class="alert__content">
    <strong class="alert__title">Success</strong>
    <p class="alert__message">Operation completed.</p>
  </div>
</div>`, 'html')}
      </div>
    </section>

    <!-- Customization -->
    <section class="section">
      <h2 class="section__title">Personalização</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Sobrescreva qualquer token redefinindo a propriedade customizada. Isso permite tematizar o EMBER para
        sua marca sem modificar o CSS fonte.
      </p>
      ${renderCodeBlock(`/* Custom theme: override EMBER tokens */
:root {
  /* Rebrand primary color */
  --color-primary: #6366F1;
  --color-primary-hover: #818CF8;

  /* Swap the base surface */
  --surface-base: #0A0A1A;
  --surface-1: #10102A;
  --surface-2: #16163A;
  --surface-3: #1C1C4A;
}`, 'css')}
      <div style="
        margin-top: var(--space-6);
        background: rgba(59, 130, 246, 0.08);
        border: 1px solid rgba(59, 130, 246, 0.2);
        border-radius: var(--radius-md);
        padding: var(--space-4) var(--space-5);
        display: flex; gap: var(--space-3); align-items: flex-start;
      ">
        <span style="color: var(--color-info); flex-shrink: 0; margin-top: 2px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        </span>
        <p style="margin: 0; font-size: var(--font-size-sm); color: var(--color-text-secondary);">
          <strong style="color: var(--color-text);">Dica:</strong> Coloque suas sobrescritas em um arquivo separado carregado
          <em>após</em> tokens.css para que elas tenham precedência via cascata.
        </p>
      </div>
    </section>

    <!-- File Structure -->
    <section class="section">
      <h2 class="section__title">Estrutura de Arquivos</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Importe as folhas de estilo do EMBER nesta ordem para garantir a cascata e especificidade corretas.
      </p>
      ${renderCodeBlock(`/* 1. Tokens — design decisions */
@import 'ember/tokens.css';

/* 2. Base — resets, typography, global styles */
@import 'ember/base.css';

/* 3. Layout — grid, containers, page structure */
@import 'ember/layout.css';

/* 4. Components — buttons, cards, alerts, etc. */
@import 'ember/components/buttons.css';
@import 'ember/components/cards.css';
@import 'ember/components/alerts.css';
@import 'ember/components/forms.css';

/* 5. Utilities (optional) — helpers, overrides */
@import 'ember/utilities.css';

/* 6. Your custom overrides (if any) */
@import 'my-theme.css';`, 'css')}
    </section>
  `;
}
