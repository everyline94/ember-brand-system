/* ============================================
   EMBER Design Book — §07 Iconografia
   Grade de ícones, diretrizes de uso, copiar para área de transferência
   ============================================ */

import { icons, copyToClipboard, showToast } from '../js/helpers.js';

const iconEntries = [
  { name: 'search',        svg: icons.search },
  { name: 'chevronDown',   svg: icons.chevronDown },
  { name: 'menu',          svg: icons.menu },
  { name: 'close',         svg: icons.close },
  { name: 'copy',          svg: icons.copy },
  { name: 'check',         svg: icons.check },
  { name: 'arrowRight',    svg: icons.arrowRight },
  { name: 'download',      svg: icons.download },
  { name: 'externalLink',  svg: icons.externalLink },
  { name: 'eye',           svg: icons.eye },
  { name: 'zap',           svg: icons.zap },
  { name: 'layers',        svg: icons.layers },
  { name: 'shield',        svg: icons.shield },
  { name: 'info',          svg: icons.info },
  { name: 'alertTriangle', svg: icons.alertTriangle },
  { name: 'checkCircle',   svg: icons.checkCircle },
  { name: 'xCircle',       svg: icons.xCircle },
];

const guidelines = [
  { label: 'Tamanho padrão',     value: '16px',          desc: 'Texto corrido, rótulos inline, UI compacta.' },
  { label: 'Tamanho de navegação',  value: '20px',          desc: 'Links da barra lateral, ações da toolbar, itens de menu.' },
  { label: 'Tamanho hero',        value: '24px',          desc: 'Destaques de funcionalidades, estados vazios, CTAs grandes.' },
  { label: 'Espessura do traço',     value: '2',             desc: 'Peso consistente em todos os ícones.' },
  { label: 'Cor',            value: 'currentColor',  desc: 'Os ícones herdam a cor do texto pai.' },
];

export default function () {
  const html = `
    <div class="page-header">
      <span class="page-header__section">\u00a707 Fundação</span>
      <h1 class="page-header__title">Iconografia</h1>
      <p class="page-header__description">
        Um conjunto curado de ícones SVG baseado no Lucide. Baseados em traço, monocromáticos e
        dimensionados para funcionar perfeitamente ao lado do texto em qualquer escala.
      </p>
    </div>

    <!-- Icon Grid -->
    <div class="section">
      <h2 class="section__title">Biblioteca de Ícones</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);
                font-size: var(--font-size-sm);">
        Clique em qualquer ícone para copiar o SVG para a área de transferência.
      </p>
      <div class="grid-4">
        ${iconEntries.map(icon => `
          <div class="icon-card" data-icon-name="${icon.name}" tabindex="0" role="button"
               aria-label="Copiar SVG de ${icon.name}"
               style="display: flex; flex-direction: column; align-items: center;
                      gap: var(--space-3); padding: var(--space-6);
                      background: var(--surface-2); border: 1px solid var(--surface-border);
                      border-radius: var(--radius-md); cursor: pointer;
                      transition: border-color var(--duration-fast) var(--ease-default),
                                  background var(--duration-fast) var(--ease-default);">
            <span style="color: var(--color-text); display: flex; align-items: center;
                         justify-content: center; width: 24px; height: 24px;">
              ${icon.svg}
            </span>
            <span style="font-family: var(--font-mono); font-size: var(--font-size-xs);
                         color: var(--color-text-muted);">
              ${icon.name}
            </span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Guidelines -->
    <div class="section">
      <h2 class="section__title">Diretrizes de Uso</h2>
      <table>
        <thead>
          <tr>
            <th>Propriedade</th>
            <th>Valor</th>
            <th>Uso</th>
          </tr>
        </thead>
        <tbody>
          ${guidelines.map(g => `
            <tr>
              <td style="font-family: var(--font-mono); font-size: var(--font-size-sm);
                         color: var(--color-text);">${g.label}</td>
              <td><code>${g.value}</code></td>
              <td style="color: var(--color-text-secondary);">${g.desc}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Size Comparison -->
    <div class="section">
      <h2 class="section__title">Comparação de Tamanhos</h2>
      <div style="display: flex; align-items: end; gap: var(--space-8);
                  padding: var(--space-6); background: var(--surface-2);
                  border: 1px solid var(--surface-border); border-radius: var(--radius-md);">
        ${[
          { size: 16, label: '16px' },
          { size: 20, label: '20px' },
          { size: 24, label: '24px' },
        ].map(s => `
          <div style="display: flex; flex-direction: column; align-items: center; gap: var(--space-2);">
            <span style="color: var(--color-text);">
              <svg width="${s.size}" height="${s.size}" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2" stroke-linecap="round"
                   stroke-linejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </span>
            <span style="font-family: var(--font-mono); font-size: var(--font-size-xs);
                         color: var(--color-text-muted);">${s.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Set up event delegation after render
  setTimeout(() => mount(), 0);

  return html;
}

export function mount() {
  document.querySelectorAll('.icon-card').forEach(card => {
    card.addEventListener('click', async () => {
      const name = card.dataset.iconName;
      const svgMarkup = icons[name];
      if (svgMarkup) {
        await copyToClipboard(svgMarkup);
        showToast(`SVG de ${name} copiado!`);
      }
    });
    card.addEventListener('keydown', async (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const name = card.dataset.iconName;
        const svgMarkup = icons[name];
        if (svgMarkup) {
          await copyToClipboard(svgMarkup);
          showToast(`SVG de ${name} copiado!`);
        }
      }
    });
  });
}
