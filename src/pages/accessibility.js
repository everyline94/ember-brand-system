/* ============================================
   EMBER Design Book — §11 Acessibilidade
   Conformidade WCAG, foco, teclado, ARIA, movimento
   ============================================ */

import { renderCodeBlock } from '../js/helpers.js';

export default function accessibility() {
  return `
    <div class="page-header">
      <span class="page-header__section">§11 Acessibilidade</span>
      <h1 class="page-header__title">Acessibilidade</h1>
      <p class="page-header__description">
        Construindo experiências inclusivas com EMBER
      </p>
    </div>

    <!-- WCAG 2.1 Compliance -->
    <section class="section">
      <h2 class="section__title">Conformidade WCAG 2.1</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        O EMBER visa a conformidade no nível <strong style="color: var(--color-text);">WCAG 2.1 AA</strong> em todos os componentes e padrões.
        Cada combinação de cores, elemento interativo e estrutura de conteúdo foi avaliada de acordo com os
        seguintes critérios.
      </p>
      <div class="grid-2">
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        ">
          <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4);">
            <span style="color: var(--color-primary);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            </span>
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0;">Taxas de Contraste</h3>
          </div>
          <table style="width: 100%;">
            <tbody>
              <tr>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Texto normal</td>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-primary); text-align: right;">4.5 : 1</td>
              </tr>
              <tr>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Texto grande (18px+)</td>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-primary); text-align: right;">3 : 1</td>
              </tr>
              <tr>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Componentes de UI</td>
                <td style="font-family: var(--font-mono); font-size: var(--font-size-sm); color: var(--color-primary); text-align: right;">3 : 1</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        ">
          <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4);">
            <span style="color: var(--color-primary);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </span>
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0;">Interação</h3>
          </div>
          <table style="width: 100%;">
            <tbody>
              <tr>
                <td style="font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Navegação por teclado</td>
                <td style="font-size: var(--font-size-sm); color: var(--color-success); text-align: right;">Suportado</td>
              </tr>
              <tr>
                <td style="font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Indicadores de foco</td>
                <td style="font-size: var(--font-size-sm); color: var(--color-success); text-align: right;">Suportado</td>
              </tr>
              <tr>
                <td style="font-size: var(--font-size-sm); color: var(--color-text); padding: var(--space-2) 0;">Suporte a leitores de tela</td>
                <td style="font-size: var(--font-size-sm); color: var(--color-success); text-align: right;">Suportado</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Color Contrast -->
    <section class="section">
      <h2 class="section__title">Contraste de Cores</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        O laranja primário <code>#FF6B2B</code> sobre o fundo escuro <code>#0d0d0d</code> alcança
        uma taxa de contraste de aproximadamente <strong style="color: var(--color-text);">7.2 : 1</strong>,
        passando confortavelmente no WCAG AA tanto para texto normal quanto para texto grande.
      </p>
      <div style="
        background: var(--surface-base);
        border: 2px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-8);
        text-align: center;
        margin-bottom: var(--space-6);
      ">
        <span style="
          font-family: var(--font-mono);
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary);
        ">#FF6B2B on #0d0d0d</span>
        <div style="margin-top: var(--space-3);">
          <span class="badge badge--success" style="
            display: inline-block;
            padding: var(--space-1) var(--space-3);
            background: rgba(34, 197, 94, 0.12);
            color: var(--color-success);
            border-radius: var(--radius-full);
            font-size: var(--font-size-sm);
            font-family: var(--font-mono);
          ">~7.2 : 1 — AA Pass</span>
        </div>
      </div>
      <div class="grid-2">
        <!-- Good contrast examples -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        ">
          <h3 style="font-size: var(--font-size-base); color: var(--color-success); margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            Bom Contraste
          </h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            <div style="background: #0d0d0d; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #FF6B2B; font-family: var(--font-mono); font-size: var(--font-size-sm);">#FF6B2B on #0d0d0d — 7.2:1</span>
            </div>
            <div style="background: #0d0d0d; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #F5F5F5; font-family: var(--font-mono); font-size: var(--font-size-sm);">#F5F5F5 on #0d0d0d — 18.1:1</span>
            </div>
            <div style="background: #161616; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #A3A3A3; font-family: var(--font-mono); font-size: var(--font-size-sm);">#A3A3A3 on #161616 — 6.3:1</span>
            </div>
          </div>
        </div>
        <!-- Poor contrast examples -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        ">
          <h3 style="font-size: var(--font-size-base); color: var(--color-error); margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
            Contraste Ruim
          </h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            <div style="background: #0d0d0d; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #3D3D3D; font-family: var(--font-mono); font-size: var(--font-size-sm);">#3D3D3D on #0d0d0d — 2.1:1</span>
            </div>
            <div style="background: #161616; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #2E2E2E; font-family: var(--font-mono); font-size: var(--font-size-sm);">#2E2E2E on #161616 — 1.5:1</span>
            </div>
            <div style="background: #1A1A1A; padding: var(--space-3) var(--space-4); border-radius: var(--radius-md);">
              <span style="color: #525252; font-family: var(--font-mono); font-size: var(--font-size-sm);">#525252 on #1A1A1A — 2.5:1</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Focus Management -->
    <section class="section">
      <h2 class="section__title">Gerenciamento de Foco</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Todos os elementos interativos no EMBER possuem estilização visível de <code>:focus-visible</code>.
        O anel de foco usa um contorno <strong style="color: var(--color-text);">2px solid laranja</strong>
        com um <strong style="color: var(--color-text);">deslocamento de 2px</strong> para visibilidade clara em superfícies escuras.
      </p>
      <div style="
        display: flex; gap: var(--space-6); align-items: center; flex-wrap: wrap;
        padding: var(--space-8);
        background: var(--surface-2);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        margin-bottom: var(--space-6);
      ">
        <button class="btn btn--primary" style="outline: 2px solid var(--color-primary); outline-offset: 2px;">
          Botão com Foco
        </button>
        <a href="#" style="
          color: var(--color-primary);
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-sm);
          text-decoration: none;
          font-size: var(--font-size-sm);
        ">Link com Foco</a>
        <input type="text" placeholder="Campo com foco" style="
          background: var(--surface-3);
          border: 1px solid var(--surface-border);
          color: var(--color-text);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-md);
          font-family: var(--font-sans);
          font-size: var(--font-size-sm);
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        " />
      </div>
      ${renderCodeBlock(`:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Remove default outline for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}`, 'css')}
    </section>

    <!-- Keyboard Navigation -->
    <section class="section">
      <h2 class="section__title">Navegação por Teclado</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Todos os componentes do EMBER são totalmente operáveis via teclado. Os seguintes atalhos se aplicam globalmente.
      </p>
      <table>
        <thead>
          <tr>
            <th>Tecla</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code style="background: var(--surface-3); padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--font-size-sm);">Tab</code></td>
            <td style="color: var(--color-text-secondary);">Mover o foco para o próximo elemento interativo</td>
          </tr>
          <tr>
            <td><code style="background: var(--surface-3); padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--font-size-sm);">Shift + Tab</code></td>
            <td style="color: var(--color-text-secondary);">Mover o foco para o elemento interativo anterior</td>
          </tr>
          <tr>
            <td><code style="background: var(--surface-3); padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--font-size-sm);">Enter / Space</code></td>
            <td style="color: var(--color-text-secondary);">Ativar o elemento em foco (botão, link, checkbox)</td>
          </tr>
          <tr>
            <td><code style="background: var(--surface-3); padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--font-size-sm);">Escape</code></td>
            <td style="color: var(--color-text-secondary);">Fechar ou dispensar (modais, dropdowns, tooltips)</td>
          </tr>
          <tr>
            <td><code style="background: var(--surface-3); padding: var(--space-1) var(--space-2); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: var(--font-size-sm);">Arrow Keys</code></td>
            <td style="color: var(--color-text-secondary);">Navegar dentro de componentes compostos (abas, menus, grupos de rádio)</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- ARIA Best Practices -->
    <section class="section">
      <h2 class="section__title">Boas Práticas ARIA</h2>
      <div style="
        background: var(--surface-2);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-6);
        margin-bottom: var(--space-6);
      ">
        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: var(--space-4);">
          <li style="display: flex; gap: var(--space-3); align-items: flex-start; color: var(--color-text-secondary); font-size: var(--font-size-sm);">
            <span style="color: var(--color-primary); flex-shrink: 0; margin-top: 2px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span><strong style="color: var(--color-text);">Use HTML semântico primeiro</strong> — prefira <code>&lt;button&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code> em vez de elementos genéricos <code>&lt;div&gt;</code> com roles ARIA.</span>
          </li>
          <li style="display: flex; gap: var(--space-3); align-items: flex-start; color: var(--color-text-secondary); font-size: var(--font-size-sm);">
            <span style="color: var(--color-primary); flex-shrink: 0; margin-top: 2px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span><strong style="color: var(--color-text);">Adicione aria-label em botões apenas com ícone</strong> — botões sem texto visível precisam de um rótulo para que leitores de tela possam anunciar sua função.</span>
          </li>
          <li style="display: flex; gap: var(--space-3); align-items: flex-start; color: var(--color-text-secondary); font-size: var(--font-size-sm);">
            <span style="color: var(--color-primary); flex-shrink: 0; margin-top: 2px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span><strong style="color: var(--color-text);">Use atributos role com moderação</strong> — adicione roles apenas quando o HTML semântico não conseguir transmitir a função do componente.</span>
          </li>
          <li style="display: flex; gap: var(--space-3); align-items: flex-start; color: var(--color-text-secondary); font-size: var(--font-size-sm);">
            <span style="color: var(--color-primary); flex-shrink: 0; margin-top: 2px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span><strong style="color: var(--color-text);">Teste com leitores de tela</strong> — verifique com VoiceOver (macOS), NVDA ou JAWS (Windows) e TalkBack (Android).</span>
          </li>
        </ul>
      </div>
      ${renderCodeBlock(`<!-- Icon-only button with aria-label -->
<button class="btn btn--ghost" aria-label="Close dialog">
  <svg><!-- close icon --></svg>
</button>

<!-- Live region for dynamic content -->
<div role="status" aria-live="polite">
  3 results found
</div>

<!-- Accessible navigation -->
<nav aria-label="Main navigation">
  <ul role="list">
    <li><a href="/overview" aria-current="page">Overview</a></li>
    <li><a href="/colors">Colors</a></li>
  </ul>
</nav>`, 'html')}
    </section>

    <!-- Reduced Motion -->
    <section class="section">
      <h2 class="section__title">Movimento Reduzido</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        O EMBER respeita a media query <code>prefers-reduced-motion</code>. Quando os usuários
        ativam o movimento reduzido nas configurações do sistema operacional, todas as durações de
        transição e animação são definidas como <strong style="color: var(--color-text);">0ms</strong>,
        desabilitando efetivamente o movimento enquanto preserva a funcionalidade.
      </p>
      ${renderCodeBlock(`@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0ms !important;
    scroll-behavior: auto !important;
  }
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
          <strong style="color: var(--color-text);">Respeitar as preferências do usuário não é opcional.</strong>
          Movimento pode causar desconforto ou danos a pessoas com distúrbios vestibulares. Sempre forneça
          uma experiência funcional e sem movimento como base.
        </p>
      </div>
    </section>

    <!-- Checklist -->
    <section class="section">
      <h2 class="section__title">Lista de Verificação de Acessibilidade</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Use esta lista de verificação para garantir que sua implementação atenda aos padrões de acessibilidade do EMBER.
      </p>
      <div style="
        background: var(--surface-2);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-6);
        display: flex; flex-direction: column; gap: var(--space-4);
      ">
        ${[
          'Contraste de cores atende AA (4.5:1 texto, 3:1 texto grande)',
          'Foco visível em todos os elementos interativos',
          'Navegável por teclado — mouse não necessário',
          'Testado com leitores de tela (VoiceOver / NVDA)',
          'Movimento reduzido respeitado via prefers-reduced-motion',
          'Link de pular para o conteúdo presente',
          'HTML semântico usado em toda a aplicação',
          'Texto alternativo fornecido para todas as imagens',
        ].map(item => `
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <span style="
              display: flex; align-items: center; justify-content: center;
              width: 24px; height: 24px; flex-shrink: 0;
              background: rgba(34, 197, 94, 0.12);
              border-radius: var(--radius-full);
              color: var(--color-success);
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span style="font-size: var(--font-size-sm); color: var(--color-text);">${item}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
