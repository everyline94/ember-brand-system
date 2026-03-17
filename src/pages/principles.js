/* ============================================
   EMBER §02 Principles
   Five guiding tenets of the design system
   ============================================ */

export default function principles() {
  const items = [
    {
      title: 'Clareza em Primeiro Lugar',
      description: 'Cada elemento conquista seu lugar. Removemos decorações que não servem à compreensão, para que os usuários concentrem sua atenção no conteúdo e não no acabamento. Na dúvida, simplifique.',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>`,
    },
    {
      title: 'Consistente por Padrão',
      description: 'Tokens garantem uniformidade em todas as superfícies, para que equipes não percam tempo debatendo valores de espaçamento ou cor. Consistência é automática, não aspiracional. Substituições são intencionais, não acidentais.',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
        <polyline points="2 17 12 22 22 17"></polyline>
        <polyline points="2 12 12 17 22 12"></polyline>
      </svg>`,
    },
    {
      title: 'Acessível Sempre',
      description: 'Razões de contraste, indicadores de foco e marcação semântica são incorporados desde o primeiro dia, não adicionados após o lançamento. WCAG AA é o mínimo, não o máximo. Todo usuário merece uma interface legível e navegável.',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>`,
    },
    {
      title: 'Amigável ao Desenvolvedor',
      description: 'Copie o nome de um token, cole no código e funciona. O sistema é projetado para ser consumido em propriedades customizadas CSS e HTML puro, sem necessidade de ferramentas de build. Se for difícil de usar, não será usado.',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>`,
    },
    {
      title: 'Nativo do Escuro',
      description: 'O EMBER é projetado para interfaces escuras desde a base, não adaptado de um tema claro. Superfícies, sombras e contraste são ajustados para ambientes de pouca luz, onde a maior parte do trabalho de desenvolvimento acontece.',
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>`,
    },
  ];

  const cards = items.map(item => `
    <div style="
      background: var(--surface-2);
      border: 1px solid var(--surface-border);
      border-radius: var(--radius-lg);
      padding: var(--space-6);
    ">
      <div style="
        color: var(--color-primary);
        margin-bottom: var(--space-4);
      ">${item.icon}</div>
      <h3 style="
        font-size: var(--font-size-lg);
        margin-bottom: var(--space-3);
      ">${item.title}</h3>
      <p style="
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        line-height: var(--line-height-relaxed);
        margin: 0;
      ">${item.description}</p>
    </div>
  `).join('');

  return `
    <div class="page-header">
      <span class="page-header__section">§02 Princípios</span>
      <h1 class="page-header__title">Princípios</h1>
      <p class="page-header__description">
        Cinco princípios orientadores que informam cada decisão no design
        system EMBER, dos valores de tokens às APIs de componentes.
      </p>
    </div>

    <section class="section">
      <div class="grid-2">
        ${cards}
      </div>
    </section>
  `;
}
