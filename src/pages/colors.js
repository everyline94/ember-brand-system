/* ============================================
   EMBER Design Book — §04 Colors
   Full palette reference with clickable swatches
   ============================================ */

import { copyToClipboard, showToast } from '../js/helpers.js';

const orangeScale = [
  { token: '--color-orange-50',  hex: '#FFF3ED' },
  { token: '--color-orange-100', hex: '#FFE2D1' },
  { token: '--color-orange-200', hex: '#FFC4A3' },
  { token: '--color-orange-300', hex: '#FFA675' },
  { token: '--color-orange-400', hex: '#FF8847' },
  { token: '--color-orange-500', hex: '#FF6B2B' },
  { token: '--color-orange-600', hex: '#E55A1B' },
  { token: '--color-orange-700', hex: '#BF4512' },
  { token: '--color-orange-800', hex: '#99350E' },
  { token: '--color-orange-900', hex: '#73280A' },
];

const neutralScale = [
  { token: '--color-neutral-0',   hex: '#FFFFFF' },
  { token: '--color-neutral-50',  hex: '#F5F5F5' },
  { token: '--color-neutral-100', hex: '#E5E5E5' },
  { token: '--color-neutral-200', hex: '#CCCCCC' },
  { token: '--color-neutral-300', hex: '#A3A3A3' },
  { token: '--color-neutral-400', hex: '#7A7A7A' },
  { token: '--color-neutral-500', hex: '#525252' },
  { token: '--color-neutral-600', hex: '#3D3D3D' },
  { token: '--color-neutral-700', hex: '#2E2E2E' },
  { token: '--color-neutral-800', hex: '#1F1F1F' },
  { token: '--color-neutral-900', hex: '#141414' },
  { token: '--color-neutral-950', hex: '#0A0A0A' },
];

const semanticColors = [
  { name: 'Success',      token: '--color-success',       hex: '#22C55E' },
  { name: 'Success Muted', token: '--color-success-muted', hex: 'rgba(34, 197, 94, 0.12)' },
  { name: 'Warning',      token: '--color-warning',       hex: '#EAB308' },
  { name: 'Warning Muted', token: '--color-warning-muted', hex: 'rgba(234, 179, 8, 0.12)' },
  { name: 'Error',        token: '--color-error',         hex: '#EF4444' },
  { name: 'Error Muted',  token: '--color-error-muted',   hex: 'rgba(239, 68, 68, 0.12)' },
  { name: 'Info',         token: '--color-info',          hex: '#3B82F6' },
  { name: 'Info Muted',   token: '--color-info-muted',    hex: 'rgba(59, 130, 246, 0.12)' },
];

const surfaceColors = [
  { name: 'Base',      token: '--surface-base', hex: '#0D0D0D' },
  { name: 'Surface 1', token: '--surface-1',    hex: '#111111' },
  { name: 'Surface 2', token: '--surface-2',    hex: '#161616' },
  { name: 'Surface 3', token: '--surface-3',    hex: '#1A1A1A' },
  { name: 'Surface 4', token: '--surface-4',    hex: '#222222' },
];

function renderSwatch(hex, token, label) {
  const isLight = ['#FFF3ED', '#FFE2D1', '#FFC4A3', '#FFFFFF', '#F5F5F5', '#E5E5E5', '#CCCCCC'].includes(hex);
  const textColor = isLight ? '#0D0D0D' : '#FFFFFF';
  return `
    <div class="color-swatch" data-hex="${hex}" tabindex="0" role="button"
         aria-label="Copy ${hex} to clipboard"
         style="background: var(${token}); color: ${textColor}; cursor: pointer;">
      <span class="color-swatch__token">${label || token}</span>
      <span class="color-swatch__hex">${hex}</span>
    </div>
  `;
}

export default function () {
  const html = `
    <div class="page-header">
      <span class="page-header__section">\u00a704 Fundação</span>
      <h1 class="page-header__title">Cores</h1>
      <p class="page-header__description">
        A paleta EMBER é ancorada por um laranja quente sobre uma base neutra escura.
        Cada cor está disponível como uma propriedade customizada CSS para uso consistente e temático.
      </p>
    </div>

    <!-- Orange Scale -->
    <div class="section">
      <h2 class="section__title">Escala Laranja</h2>
      <div class="grid-4">
        ${orangeScale.map(c => renderSwatch(c.hex, c.token, c.token.replace('--color-', ''))).join('')}
      </div>
    </div>

    <!-- Neutrals -->
    <div class="section">
      <h2 class="section__title">Neutros</h2>
      <div class="grid-4">
        ${neutralScale.map(c => renderSwatch(c.hex, c.token, c.token.replace('--color-', ''))).join('')}
      </div>
    </div>

    <!-- Semantic Colors -->
    <div class="section">
      <h2 class="section__title">Cores Semânticas</h2>
      <div class="grid-4">
        ${semanticColors.map(c => renderSwatch(c.hex, c.token, c.name)).join('')}
      </div>
    </div>

    <!-- Surfaces -->
    <div class="section">
      <h2 class="section__title">Cores de Superfície</h2>
      <p style="color: var(--color-text-secondary); margin-bottom: var(--space-6);">
        Superfícies em camadas criam profundidade sem competir com o conteúdo. Cada nível é uma
        mudança sutil em relação ao fundo base.
      </p>
      <div class="grid-3">
        ${surfaceColors.map(c => renderSwatch(c.hex, c.token, c.name)).join('')}
      </div>
    </div>
  `;

  // Set up event delegation after render
  setTimeout(() => mount(), 0);

  return html;
}

export function mount() {
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', async () => {
      const hex = swatch.dataset.hex;
      await copyToClipboard(hex);
      showToast(`Copiado! ${hex}`);
    });
    swatch.addEventListener('keydown', async (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const hex = swatch.dataset.hex;
        await copyToClipboard(hex);
        showToast(`Copiado! ${hex}`);
      }
    });
  });
}
