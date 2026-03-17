/* ============================================
   EMBER Design Book — §13 Downloads
   Recursos, assets e template de início rápido
   ============================================ */

import { renderCodeBlock } from '../js/helpers.js';

export default function downloads() {
  return `
    <div class="page-header">
      <span class="page-header__section">§13 Downloads</span>
      <h1 class="page-header__title">Downloads</h1>
      <p class="page-header__description">
        Assets e recursos para o seu projeto
      </p>
    </div>

    <!-- Download Cards -->
    <section class="section">
      <h2 class="section__title">Assets</h2>
      <div class="grid-3">

        <!-- Design Tokens -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; flex-direction: column; gap: var(--space-4);
        ">
          <div style="color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <div>
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">Design Tokens</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
              Todos os design tokens como Propriedades Customizadas CSS
            </p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-family: var(--font-mono); font-size: var(--font-size-xs); color: var(--color-text-muted);">tokens.css ~3KB</span>
            <button class="btn btn--primary" onclick="this.textContent='Baixado!';setTimeout(()=>this.textContent='Download',2000)" style="
              display: inline-flex; align-items: center; gap: var(--space-2);
              font-size: var(--font-size-sm); padding: var(--space-2) var(--space-4);
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download
            </button>
          </div>
        </div>

        <!-- Icon Library -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; flex-direction: column; gap: var(--space-4);
        ">
          <div style="color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          </div>
          <div>
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">Biblioteca de Ícones</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
              17 ícones SVG otimizados para a web
            </p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-family: var(--font-mono); font-size: var(--font-size-xs); color: var(--color-text-muted);">icons.svg ~5KB</span>
            <button class="btn btn--primary" onclick="this.textContent='Baixado!';setTimeout(()=>this.textContent='Download',2000)" style="
              display: inline-flex; align-items: center; gap: var(--space-2);
              font-size: var(--font-size-sm); padding: var(--space-2) var(--space-4);
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download
            </button>
          </div>
        </div>

        <!-- Full CSS Bundle -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          display: flex; flex-direction: column; gap: var(--space-4);
        ">
          <div style="color: var(--color-primary);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
          </div>
          <div>
            <h3 style="font-size: var(--font-size-lg); color: var(--color-text); margin: 0 0 var(--space-2) 0;">CSS Completo</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
              Folha de estilos completa incluindo todos os componentes
            </p>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-family: var(--font-mono); font-size: var(--font-size-xs); color: var(--color-text-muted);">ember.css ~12KB</span>
            <button class="btn btn--primary" onclick="this.textContent='Baixado!';setTimeout(()=>this.textContent='Download',2000)" style="
              display: inline-flex; align-items: center; gap: var(--space-2);
              font-size: var(--font-size-sm); padding: var(--space-2) var(--space-4);
            ">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download
            </button>
          </div>
        </div>

      </div>
    </section>

    <!-- Quick Start Template -->
    <section class="section">
      <h2 class="section__title">Template de Início Rápido</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Copie este template HTML mínimo para começar a construir com o EMBER imediatamente.
      </p>
      ${renderCodeBlock(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My EMBER Project</title>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">

  <!-- EMBER CSS -->
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/components.css">
</head>
<body style="background: var(--surface-base); color: var(--color-text);">

  <main style="max-width: 640px; margin: 0 auto; padding: var(--space-8);">
    <div class="card">
      <h1 style="font-family: var(--font-mono); font-size: var(--font-size-2xl); margin-bottom: var(--space-4);">
        Hello, EMBER
      </h1>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Your dark-native design system is ready. Start building
        inclusive, consistent interfaces.
      </p>
      <button class="btn btn--primary">Get Started</button>
    </div>
  </main>

</body>
</html>`, 'html')}
    </section>

    <!-- Links & Resources -->
    <section class="section">
      <h2 class="section__title">Links e Recursos</h2>
      <div class="grid-2">

        <a href="https://fonts.google.com/specimen/JetBrains+Mono" target="_blank" rel="noopener noreferrer" style="
          display: flex; align-items: center; gap: var(--space-4);
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          text-decoration: none;
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 40px; height: 40px; flex-shrink: 0;
            background: rgba(255, 107, 43, 0.1);
            border-radius: var(--radius-md);
            color: var(--color-primary);
            font-family: var(--font-mono);
            font-weight: var(--font-weight-bold);
            font-size: var(--font-size-lg);
          ">Jb</span>
          <div>
            <span style="font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); display: block;">JetBrains Mono</span>
            <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">fonts.google.com</span>
          </div>
          <span style="margin-left: auto; color: var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </span>
        </a>

        <a href="https://fonts.google.com/specimen/IBM+Plex+Sans" target="_blank" rel="noopener noreferrer" style="
          display: flex; align-items: center; gap: var(--space-4);
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          text-decoration: none;
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 40px; height: 40px; flex-shrink: 0;
            background: rgba(255, 107, 43, 0.1);
            border-radius: var(--radius-md);
            color: var(--color-primary);
            font-family: var(--font-sans);
            font-weight: var(--font-weight-bold);
            font-size: var(--font-size-lg);
          ">Px</span>
          <div>
            <span style="font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); display: block;">IBM Plex Sans</span>
            <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">fonts.google.com</span>
          </div>
          <span style="margin-left: auto; color: var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </span>
        </a>

        <a href="#" style="
          display: flex; align-items: center; gap: var(--space-4);
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          text-decoration: none;
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 40px; height: 40px; flex-shrink: 0;
            background: rgba(255, 107, 43, 0.1);
            border-radius: var(--radius-md);
            color: var(--color-primary);
          ">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </span>
          <div>
            <span style="font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); display: block;">Repositório GitHub</span>
            <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">Código fonte &amp; issues</span>
          </div>
          <span style="margin-left: auto; color: var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </span>
        </a>

        <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener noreferrer" style="
          display: flex; align-items: center; gap: var(--space-4);
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          padding: var(--space-5) var(--space-6);
          text-decoration: none;
          transition: border-color var(--duration-fast) var(--ease-default),
                      background var(--duration-fast) var(--ease-default);
        " onmouseover="this.style.borderColor='var(--surface-border-hover)';this.style.background='var(--surface-3)'"
           onmouseout="this.style.borderColor='var(--surface-border)';this.style.background='var(--surface-2)'">
          <span style="
            display: flex; align-items: center; justify-content: center;
            width: 40px; height: 40px; flex-shrink: 0;
            background: rgba(255, 107, 43, 0.1);
            border-radius: var(--radius-md);
            color: var(--color-primary);
          ">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </span>
          <div>
            <span style="font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); color: var(--color-text); display: block;">Diretrizes WCAG</span>
            <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);">w3.org/WAI/WCAG21</span>
          </div>
          <span style="margin-left: auto; color: var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </span>
        </a>

      </div>
    </section>
  `;
}
