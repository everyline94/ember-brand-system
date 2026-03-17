/* ============================================
   EMBER §03 Logo
   Logo variants, usage guidelines, and sizing
   ============================================ */

export default function logo() {
  const flameSvg = `<svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
  </svg>`;

  return `
    <div class="page-header">
      <span class="page-header__section">§03 Logo</span>
      <h1 class="page-header__title">Logo</h1>
      <p class="page-header__description">
        A marca EMBER combina um ícone de chama simplificado com letras
        monoespaçadas em negrito. Use-a de forma consistente para manter o reconhecimento da marca.
      </p>
    </div>

    <!-- Logo Display -->
    <section class="section">
      <h2 class="section__title">Marca Primária</h2>
      <div style="
        background: var(--surface-2);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-12) var(--space-8);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-4);
      ">
        <svg width="48" height="60" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: var(--color-primary);">
          <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
        </svg>
        <span style="
          font-family: var(--font-mono);
          font-size: 3.5rem;
          font-weight: var(--font-weight-bold);
          letter-spacing: var(--tracking-wide);
          color: var(--color-primary);
        ">EMBER</span>
      </div>
    </section>

    <!-- Variants -->
    <section class="section">
      <h2 class="section__title">Variantes</h2>
      <div class="grid-3">

        <!-- Primary -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        ">
          <div style="
            padding: var(--space-8) var(--space-6);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-3);
            background: var(--surface-base);
          ">
            <svg width="24" height="30" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: var(--color-primary);">
              <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
            </svg>
            <span style="
              font-family: var(--font-mono);
              font-size: var(--font-size-2xl);
              font-weight: var(--font-weight-bold);
              letter-spacing: var(--tracking-wide);
              color: var(--color-primary);
            ">EMBER</span>
          </div>
          <div style="padding: var(--space-4) var(--space-6);">
            <p style="
              font-family: var(--font-mono);
              font-size: var(--font-size-xs);
              text-transform: uppercase;
              letter-spacing: var(--tracking-wider);
              color: var(--color-text-muted);
              margin: 0;
            ">Primário</p>
            <p style="
              font-size: var(--font-size-sm);
              color: var(--color-text-secondary);
              margin: var(--space-1) 0 0;
            ">Laranja sobre fundo escuro</p>
          </div>
        </div>

        <!-- Monochrome -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        ">
          <div style="
            padding: var(--space-8) var(--space-6);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-3);
            background: var(--surface-base);
          ">
            <svg width="24" height="30" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: var(--color-neutral-0);">
              <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
            </svg>
            <span style="
              font-family: var(--font-mono);
              font-size: var(--font-size-2xl);
              font-weight: var(--font-weight-bold);
              letter-spacing: var(--tracking-wide);
              color: var(--color-neutral-0);
            ">EMBER</span>
          </div>
          <div style="padding: var(--space-4) var(--space-6);">
            <p style="
              font-family: var(--font-mono);
              font-size: var(--font-size-xs);
              text-transform: uppercase;
              letter-spacing: var(--tracking-wider);
              color: var(--color-text-muted);
              margin: 0;
            ">Monocromático</p>
            <p style="
              font-size: var(--font-size-sm);
              color: var(--color-text-secondary);
              margin: var(--space-1) 0 0;
            ">Branco sobre fundo escuro</p>
          </div>
        </div>

        <!-- Reversed -->
        <div style="
          background: var(--surface-2);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        ">
          <div style="
            padding: var(--space-8) var(--space-6);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-3);
            background: var(--color-neutral-50);
            border-radius: var(--radius-lg) var(--radius-lg) 0 0;
          ">
            <svg width="24" height="30" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: var(--color-neutral-900);">
              <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
            </svg>
            <span style="
              font-family: var(--font-mono);
              font-size: var(--font-size-2xl);
              font-weight: var(--font-weight-bold);
              letter-spacing: var(--tracking-wide);
              color: var(--color-neutral-900);
            ">EMBER</span>
          </div>
          <div style="padding: var(--space-4) var(--space-6);">
            <p style="
              font-family: var(--font-mono);
              font-size: var(--font-size-xs);
              text-transform: uppercase;
              letter-spacing: var(--tracking-wider);
              color: var(--color-text-muted);
              margin: 0;
            ">Invertido</p>
            <p style="
              font-size: var(--font-size-sm);
              color: var(--color-text-secondary);
              margin: var(--space-1) 0 0;
            ">Escuro sobre fundo claro</p>
          </div>
        </div>

      </div>
    </section>

    <!-- Do's and Don'ts -->
    <section class="section">
      <h2 class="section__title">Diretrizes de Uso</h2>
      <div class="grid-2">

        <!-- Do's -->
        <div>
          <h3 style="
            font-size: var(--font-size-base);
            color: var(--color-success);
            margin-bottom: var(--space-4);
            display: flex;
            align-items: center;
            gap: var(--space-2);
          ">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            Faça
          </h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            <div style="
              background: var(--color-success-muted);
              border: 1px solid rgba(34, 197, 94, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Use o logo em fundos escuros onde o contraste é garantido.
              </p>
            </div>
            <div style="
              background: var(--color-success-muted);
              border: 1px solid rgba(34, 197, 94, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Mantenha um espaço livre de pelo menos 1x a altura da chama ao redor da marca.
              </p>
            </div>
            <div style="
              background: var(--color-success-muted);
              border: 1px solid rgba(34, 197, 94, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Use apenas as cores aprovadas da marca: laranja primário, branco ou neutro escuro.
              </p>
            </div>
          </div>
        </div>

        <!-- Don'ts -->
        <div>
          <h3 style="
            font-size: var(--font-size-base);
            color: var(--color-error);
            margin-bottom: var(--space-4);
            display: flex;
            align-items: center;
            gap: var(--space-2);
          ">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            Não Faça
          </h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            <div style="
              background: var(--color-error-muted);
              border: 1px solid rgba(239, 68, 68, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Esticar, inclinar ou distorcer o logo de qualquer forma.
              </p>
            </div>
            <div style="
              background: var(--color-error-muted);
              border: 1px solid rgba(239, 68, 68, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Recolorir o logo com cores ou gradientes não aprovados.
              </p>
            </div>
            <div style="
              background: var(--color-error-muted);
              border: 1px solid rgba(239, 68, 68, 0.2);
              border-radius: var(--radius-md);
              padding: var(--space-4);
            ">
              <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin: 0;">
                Colocar o logo em fundos carregados, imagens ou padrões.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Minimum Size -->
    <section class="section">
      <h2 class="section__title">Tamanho Mínimo</h2>
      <p style="
        color: var(--color-text-secondary);
        margin-bottom: var(--space-6);
        max-width: 640px;
      ">
        Para preservar a legibilidade, nunca renderize o logo EMBER menor que
        os tamanhos mínimos mostrados abaixo. O ícone da chama sozinho pode ser usado como
        favicon ou ícone de aplicativo em dimensões menores.
      </p>
      <div style="
        display: flex;
        align-items: flex-end;
        gap: var(--space-10);
        background: var(--surface-2);
        border: 1px solid var(--surface-border);
        border-radius: var(--radius-lg);
        padding: var(--space-8);
      ">
        <!-- Full logo minimum -->
        <div style="text-align: center;">
          <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-2);
            margin-bottom: var(--space-3);
            color: var(--color-primary);
          ">
            <svg width="16" height="20" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
            </svg>
            <span style="
              font-family: var(--font-mono);
              font-size: var(--font-size-base);
              font-weight: var(--font-weight-bold);
              letter-spacing: var(--tracking-wide);
            ">EMBER</span>
          </div>
          <p style="
            font-family: var(--font-mono);
            font-size: var(--font-size-xs);
            color: var(--color-text-muted);
            margin: 0;
          ">Marca completa: 80px de largura</p>
        </div>

        <!-- Icon-only minimum -->
        <div style="text-align: center;">
          <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: var(--space-3);
            color: var(--color-primary);
          ">
            <svg width="16" height="20" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 0C16 0 28 12 28 24C28 32 22.627 40 16 40C9.373 40 4 32 4 24C4 18 8 12 12 8C12 8 12 16 16 20C20 16 16 0 16 0Z" fill="currentColor"/>
            </svg>
          </div>
          <p style="
            font-family: var(--font-mono);
            font-size: var(--font-size-xs);
            color: var(--color-text-muted);
            margin: 0;
          ">Apenas ícone: 16px</p>
        </div>
      </div>
    </section>
  `;
}
