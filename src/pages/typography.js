/* ============================================
   EMBER Design Book — §05 Tipografia
   Famílias tipográficas, escala, pesos e espaçamento
   ============================================ */

const typeScale = [
  { name: 'xs',   token: '--font-size-xs',   rem: '0.75rem',  px: '12px' },
  { name: 'sm',   token: '--font-size-sm',   rem: '0.875rem', px: '14px' },
  { name: 'base', token: '--font-size-base', rem: '1rem',     px: '16px' },
  { name: 'lg',   token: '--font-size-lg',   rem: '1.125rem', px: '18px' },
  { name: 'xl',   token: '--font-size-xl',   rem: '1.25rem',  px: '20px' },
  { name: '2xl',  token: '--font-size-2xl',  rem: '1.5rem',   px: '24px' },
  { name: '3xl',  token: '--font-size-3xl',  rem: '1.875rem', px: '30px' },
  { name: '4xl',  token: '--font-size-4xl',  rem: '2.25rem',  px: '36px' },
  { name: '5xl',  token: '--font-size-5xl',  rem: '3rem',     px: '48px' },
];

const fontWeights = [
  { name: 'Regular',  token: '--font-weight-regular',  value: '400' },
  { name: 'Medium',   token: '--font-weight-medium',   value: '500' },
  { name: 'Semibold', token: '--font-weight-semibold', value: '600' },
  { name: 'Bold',     token: '--font-weight-bold',     value: '700' },
];

const lineHeights = [
  { name: 'Tight',   token: '--line-height-tight',   value: '1.2' },
  { name: 'Normal',  token: '--line-height-normal',   value: '1.5' },
  { name: 'Relaxed', token: '--line-height-relaxed',  value: '1.7' },
];

export default function () {
  return `
    <div class="page-header">
      <span class="page-header__section">\u00a705 Fundação</span>
      <h1 class="page-header__title">Tipografia</h1>
      <p class="page-header__description">
        Duas famílias tipográficas compõem a voz EMBER: JetBrains Mono para títulos e código,
        IBM Plex Sans para texto corrido e elementos de interface.
      </p>
    </div>

    <!-- Famílias Tipográficas -->
    <div class="section">
      <h2 class="section__title">Famílias Tipográficas</h2>
      <div class="grid-2">
        <div style="background: var(--surface-2); border: 1px solid var(--surface-border);
                    border-radius: var(--radius-md); padding: var(--space-6);">
          <h3 style="font-family: var(--font-mono); font-size: var(--font-size-2xl);
                     margin-bottom: var(--space-3);">JetBrains Mono</h3>
          <p style="font-family: var(--font-mono); font-size: var(--font-size-sm);
                    color: var(--color-text-muted); margin-bottom: var(--space-4);">
            var(--font-mono)
          </p>
          <p style="font-family: var(--font-mono); font-size: var(--font-size-base);
                    color: var(--color-text-secondary); line-height: var(--line-height-relaxed);">
            Títulos, trechos de código, rótulos e navegação.
            ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>
            abcdefghijklmnopqrstuvwxyz<br>
            0123456789 !@#$%^&amp;*()
          </p>
        </div>
        <div style="background: var(--surface-2); border: 1px solid var(--surface-border);
                    border-radius: var(--radius-md); padding: var(--space-6);">
          <h3 style="font-family: var(--font-sans); font-size: var(--font-size-2xl);
                     margin-bottom: var(--space-3);">IBM Plex Sans</h3>
          <p style="font-family: var(--font-sans); font-size: var(--font-size-sm);
                    color: var(--color-text-muted); margin-bottom: var(--space-4);">
            var(--font-sans)
          </p>
          <p style="font-family: var(--font-sans); font-size: var(--font-size-base);
                    color: var(--color-text-secondary); line-height: var(--line-height-relaxed);">
            Texto corrido, descrições e textos de interface.
            ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>
            abcdefghijklmnopqrstuvwxyz<br>
            0123456789 !@#$%^&amp;*()
          </p>
        </div>
      </div>
    </div>

    <!-- Escala Tipográfica -->
    <div class="section">
      <h2 class="section__title">Escala Tipográfica</h2>
      <div style="display: flex; flex-direction: column; gap: var(--space-4);">
        ${typeScale.map(t => `
          <div class="type-specimen" style="display: flex; align-items: baseline; gap: var(--space-6);
               padding: var(--space-4); border-bottom: 1px solid var(--surface-border);">
            <div style="min-width: 120px; flex-shrink: 0;">
              <code style="font-size: var(--font-size-xs); color: var(--color-orange-300);">${t.name}</code>
              <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);
                           margin-left: var(--space-2);">${t.rem} / ${t.px}</span>
            </div>
            <span style="font-size: var(${t.token}); font-family: var(--font-sans);
                         color: var(--color-text); white-space: nowrap; overflow: hidden;
                         text-overflow: ellipsis;">
              A rápida raposa marrom salta sobre o cão preguiçoso
            </span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Pesos -->
    <div class="section">
      <h2 class="section__title">Pesos</h2>
      <div class="grid-2">
        ${fontWeights.map(w => `
          <div style="background: var(--surface-2); border: 1px solid var(--surface-border);
                      border-radius: var(--radius-md); padding: var(--space-6);">
            <p style="font-family: var(--font-sans); font-size: var(--font-size-2xl);
                      font-weight: var(${w.token}); color: var(--color-text);
                      margin-bottom: var(--space-3);">
              ${w.name}
            </p>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-muted);">
              <code>${w.token}</code> &mdash; ${w.value}
            </p>
            <p style="font-family: var(--font-sans); font-weight: var(${w.token});
                      color: var(--color-text-secondary); margin-top: var(--space-3);
                      line-height: var(--line-height-relaxed);">
              Design não é apenas aparência. Design é como funciona.
            </p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Alturas de Linha -->
    <div class="section">
      <h2 class="section__title">Alturas de Linha</h2>
      <div class="grid-3">
        ${lineHeights.map(lh => `
          <div style="background: var(--surface-2); border: 1px solid var(--surface-border);
                      border-radius: var(--radius-md); padding: var(--space-6);">
            <p style="font-size: var(--font-size-sm); color: var(--color-primary);
                      font-family: var(--font-mono); margin-bottom: var(--space-2);">
              ${lh.name}
            </p>
            <p style="font-size: var(--font-size-xs); color: var(--color-text-muted);
                      margin-bottom: var(--space-4);">
              <code>${lh.token}</code> &mdash; ${lh.value}
            </p>
            <p style="font-family: var(--font-sans); font-size: var(--font-size-base);
                      line-height: var(${lh.token}); color: var(--color-text-secondary);
                      background: var(--surface-3); padding: var(--space-3);
                      border-radius: var(--radius-sm);">
              Tipografia é a arte de conferir à linguagem humana uma forma visual duradoura.
              Uma boa tipografia torna o ato de ler algo natural.
            </p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Specimen ao Vivo -->
    <div class="section">
      <h2 class="section__title">Specimen ao Vivo</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-4);">
        Clique abaixo e digite para visualizar como as fontes EMBER são renderizadas em diferentes tamanhos.
      </p>
      <div class="type-specimen__live" contenteditable="true"
           style="font-family: var(--font-mono); font-size: var(--font-size-3xl);
                  color: var(--color-text); background: var(--surface-2);
                  border: 1px solid var(--surface-border);
                  border-radius: var(--radius-md); padding: var(--space-6);
                  min-height: 120px; outline: none; line-height: var(--line-height-tight);
                  caret-color: var(--color-primary);
                  transition: border-color var(--duration-fast) var(--ease-default);"
           onfocus="this.style.borderColor='var(--surface-border-hover)'"
           onblur="this.style.borderColor='var(--surface-border)'"
           spellcheck="false">
        Digite seu texto aqui...
      </div>
    </div>
  `;
}
