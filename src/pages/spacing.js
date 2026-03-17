/* ============================================
   EMBER Design Book — §06 Espaçamento
   Escala de espaçamento base-4 com referência visual
   ============================================ */

const spacingTokens = [
  { name: 'space-1',  token: '--space-1',  rem: '0.25rem', px: '4px'  },
  { name: 'space-2',  token: '--space-2',  rem: '0.5rem',  px: '8px'  },
  { name: 'space-3',  token: '--space-3',  rem: '0.75rem', px: '12px' },
  { name: 'space-4',  token: '--space-4',  rem: '1rem',    px: '16px' },
  { name: 'space-5',  token: '--space-5',  rem: '1.25rem', px: '20px' },
  { name: 'space-6',  token: '--space-6',  rem: '1.5rem',  px: '24px' },
  { name: 'space-8',  token: '--space-8',  rem: '2rem',    px: '32px' },
  { name: 'space-10', token: '--space-10', rem: '2.5rem',  px: '40px' },
  { name: 'space-12', token: '--space-12', rem: '3rem',    px: '48px' },
  { name: 'space-16', token: '--space-16', rem: '4rem',    px: '64px' },
  { name: 'space-20', token: '--space-20', rem: '5rem',    px: '80px' },
  { name: 'space-24', token: '--space-24', rem: '6rem',    px: '96px' },
];

const useCases = [
  { tokens: 'space-1, space-2',  label: 'Lacunas estreitas',      desc: 'Espaçamento de ícones inline, padding de badges, lacunas de formulários compactos.' },
  { tokens: 'space-3, space-4',  label: 'Padding padrão',  desc: 'Padding de botões, campos de entrada, espaçamento interno de cards.' },
  { tokens: 'space-5, space-6',  label: 'Lacunas de componentes',   desc: 'Espaçamento entre elementos relacionados, lacunas de grid.' },
  { tokens: 'space-8, space-10', label: 'Lacunas de seção',     desc: 'Espaçamento entre blocos de conteúdo dentro de uma seção.' },
  { tokens: 'space-12, space-16', label: 'Espaçamento de layout',  desc: 'Padding de conteúdo da página, divisores de seções principais.' },
  { tokens: 'space-20, space-24', label: 'Espaçamento hero',    desc: 'Margens de nível superior da página, grandes espaços em branco decorativos.' },
];

const demoSteps = [
  { token: '--space-2',  name: 'space-2' },
  { token: '--space-4',  name: 'space-4' },
  { token: '--space-6',  name: 'space-6' },
  { token: '--space-8',  name: 'space-8' },
  { token: '--space-12', name: 'space-12' },
];

export default function () {
  const maxPx = 96; // space-24

  return `
    <div class="page-header">
      <span class="page-header__section">\u00a706 Fundação</span>
      <h1 class="page-header__title">Espaçamento</h1>
      <p class="page-header__description">
        Uma escala de espaçamento base-4 consistente traz ritmo e estrutura a todo layout.
        Todos os valores são definidos como propriedades CSS customizadas para aplicação uniforme.
      </p>
    </div>

    <!-- Escala Base-4 -->
    <div class="section">
      <h2 class="section__title">Escala Base-4</h2>
      <div style="display: flex; flex-direction: column; gap: var(--space-3);">
        ${spacingTokens.map(s => {
          const pxNum = parseInt(s.px, 10);
          const widthPercent = Math.round((pxNum / maxPx) * 100);
          return `
            <div style="display: flex; align-items: center; gap: var(--space-4);">
              <div style="min-width: 100px; flex-shrink: 0;">
                <code style="font-size: var(--font-size-xs); color: var(--color-orange-300);">${s.name}</code>
              </div>
              <div style="flex: 1; height: var(--space-4); background: var(--surface-2);
                          border-radius: var(--radius-sm); overflow: hidden;">
                <div style="width: ${widthPercent}%; height: 100%;
                            background: var(--color-primary); border-radius: var(--radius-sm);
                            opacity: 0.85;"></div>
              </div>
              <div style="min-width: 100px; flex-shrink: 0; text-align: right;">
                <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);
                             font-family: var(--font-mono);">${s.rem}</span>
                <span style="font-size: var(--font-size-xs); color: var(--color-text-muted);
                             margin-left: var(--space-2);">${s.px}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Casos de Uso -->
    <div class="section">
      <h2 class="section__title">Casos de Uso</h2>
      <div class="grid-2">
        ${useCases.map(u => `
          <div style="background: var(--surface-2); border: 1px solid var(--surface-border);
                      border-radius: var(--radius-md); padding: var(--space-6);">
            <p style="font-family: var(--font-mono); font-size: var(--font-size-sm);
                      color: var(--color-primary); margin-bottom: var(--space-2);">
              ${u.tokens}
            </p>
            <h3 style="font-size: var(--font-size-base); margin-bottom: var(--space-2);">${u.label}</h3>
            <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${u.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Demonstração Visual -->
    <div class="section">
      <h2 class="section__title">Demonstração de Padding</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Cada caixa abaixo usa um token de espaçamento diferente como padding, ilustrando como
        a escala progride.
      </p>
      <div style="display: flex; flex-direction: column; gap: var(--space-6);">
        ${demoSteps.map(d => `
          <div style="display: flex; align-items: center; gap: var(--space-6);">
            <div style="min-width: 100px; flex-shrink: 0;">
              <code style="font-size: var(--font-size-sm); color: var(--color-orange-300);">${d.name}</code>
            </div>
            <div style="flex: 1; background: var(--surface-2); border: 1px solid var(--surface-border);
                        border-radius: var(--radius-md); padding: var(${d.token});">
              <div style="background: var(--color-primary-muted); border: 1px dashed var(--color-primary);
                          border-radius: var(--radius-sm); padding: var(--space-3);
                          font-size: var(--font-size-sm); color: var(--color-text-secondary);
                          text-align: center;">
                Área de conteúdo
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
