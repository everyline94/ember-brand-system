/* ============================================
   EMBER §01 Overview
   Landing page with stats and explore cards
   ============================================ */

export default function overview() {
  return `
    <div class="page-header">
      <span class="page-header__section">§01 Visão Geral</span>
      <h1 class="page-header__title" style="
        font-size: var(--font-size-5xl);
        letter-spacing: var(--tracking-tight);
      ">EMBER</h1>
      <p class="page-header__description">
        Um design system nativo do escuro, construído para clareza, consistência e
        experiência do desenvolvedor. Cada token, componente e padrão é criado
        para se integrar naturalmente em superfícies escuras.
      </p>
    </div>

    <!-- Stats -->
    <section class="section">
      <div class="grid-4">
        <div class="stat" style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          text-align: center;
        ">
          <span style="
            display: block;
            font-family: var(--font-mono);
            font-size: var(--font-size-3xl);
            font-weight: var(--font-weight-bold);
            color: var(--color-primary);
            line-height: var(--line-height-tight);
            margin-bottom: var(--space-2);
          ">120+</span>
          <span style="
            font-size: var(--font-size-sm);
            color: var(--color-text-muted);
          ">Tokens de Design</span>
        </div>
        <div class="stat" style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          text-align: center;
        ">
          <span style="
            display: block;
            font-family: var(--font-mono);
            font-size: var(--font-size-3xl);
            font-weight: var(--font-weight-bold);
            color: var(--color-primary);
            line-height: var(--line-height-tight);
            margin-bottom: var(--space-2);
          ">15</span>
          <span style="
            font-size: var(--font-size-sm);
            color: var(--color-text-muted);
          ">Componentes</span>
        </div>
        <div class="stat" style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          text-align: center;
        ">
          <span style="
            display: block;
            font-family: var(--font-mono);
            font-size: var(--font-size-3xl);
            font-weight: var(--font-weight-bold);
            color: var(--color-primary);
            line-height: var(--line-height-tight);
            margin-bottom: var(--space-2);
          ">13</span>
          <span style="
            font-size: var(--font-size-sm);
            color: var(--color-text-muted);
          ">Páginas</span>
        </div>
        <div class="stat" style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          text-align: center;
        ">
          <span style="
            display: block;
            font-family: var(--font-mono);
            font-size: var(--font-size-3xl);
            font-weight: var(--font-weight-bold);
            color: var(--color-primary);
            line-height: var(--line-height-tight);
            margin-bottom: var(--space-2);
          ">AA</span>
          <span style="
            font-size: var(--font-size-sm);
            color: var(--color-text-muted);
          ">Conformidade WCAG</span>
        </div>
      </div>
    </section>

    <!-- Explore -->
    <section class="section">
      <h2 class="section__title">Explore o Sistema</h2>
      <div class="grid-3">

        <a href="/principles" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Princípios</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            Os cinco princípios orientadores que moldam cada decisão no sistema EMBER.
          </p>
        </a>

        <a href="/colors" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="13.5" cy="6.5" r="4.5"></circle>
              <circle cx="17.5" cy="14.5" r="4.5"></circle>
              <circle cx="8.5" cy="14.5" r="4.5"></circle>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Cores</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            Escala laranja, neutros, paleta semântica e tokens de superfície para UI escura.
          </p>
        </a>

        <a href="/typography" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="4 7 4 4 20 4 20 7"></polyline>
              <line x1="9" y1="20" x2="15" y2="20"></line>
              <line x1="12" y1="4" x2="12" y2="20"></line>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Tipografia</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            JetBrains Mono para títulos e código. IBM Plex Sans para texto corrido.
          </p>
        </a>

        <a href="/spacing" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Espaçamento</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            Escala de espaçamento base-4 e primitivas de layout para ritmo consistente.
          </p>
        </a>

        <a href="/atoms" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Átomos</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            Botões, campos de entrada, badges, tags e outros elementos fundamentais de UI.
          </p>
        </a>

        <a href="/accessibility" style="
          display: block;
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
          text-decoration: none;
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <div style="margin-bottom: var(--space-4); color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
          </div>
          <h3 style="font-size: var(--font-size-lg); margin-bottom: var(--space-2); color: var(--color-text);">Acessibilidade</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin: 0;">
            Razões de contraste WCAG AA, gerenciamento de foco e suporte a leitores de tela.
          </p>
        </a>

      </div>
    </section>
  `;
}
