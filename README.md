# EMBER Design System

Documentação interativa (Design Book) para o sistema de design **EMBER** — construído com HTML puro, CSS com Custom Properties e JavaScript vanilla. Zero frameworks, zero dependências.

## Preview

![EMBER Design Book](https://img.shields.io/badge/EMBER-Design%20System-FF6B2B?style=for-the-badge&labelColor=0d0d0d)

- **13 páginas** navegáveis via SPA com hash routing
- **120+ design tokens** como CSS Custom Properties
- **15 componentes** documentados com preview interativo
- **Dark-first** — laranja `#FF6B2B` sobre `#0d0d0d`
- **Acessível** — WCAG AA, `prefers-reduced-motion`, skip-link, foco visível

## Como rodar

```bash
# Qualquer servidor estático funciona
python3 -m http.server 8080

# Abrir no browser
open http://localhost:8080/public/index.html
```

Não precisa de `npm install`, build, ou qualquer ferramenta. Basta servir os arquivos.

## Estrutura

```
ember/
├── public/
│   └── index.html                 # Entry point da SPA
├── preview-tokens.html            # Preview isolado dos tokens (standalone)
├── src/
│   ├── styles/
│   │   ├── tokens.css             # Design tokens (cores, tipografia, espaçamento, etc.)
│   │   ├── base.css               # Reset + estilos globais
│   │   ├── layout.css             # Layout principal + responsivo
│   │   └── components/            # Um CSS por componente (19 arquivos)
│   ├── templates/
│   │   └── component-page.js      # Template reutilizável para páginas de componentes
│   ├── pages/                     # Cada página exporta uma função → HTML string
│   │   ├── overview.js            # §01 Visão Geral
│   │   ├── principles.js          # §02 Princípios
│   │   ├── logo.js                # §03 Logo
│   │   ├── colors.js              # §04 Cores
│   │   ├── typography.js          # §05 Tipografia
│   │   ├── spacing.js             # §06 Espaçamento
│   │   ├── iconography.js         # §07 Iconografia
│   │   ├── atoms.js               # §08 Átomos
│   │   ├── molecules.js           # §09 Moléculas
│   │   ├── organisms.js           # §10 Organismos
│   │   ├── accessibility.js       # §11 Acessibilidade
│   │   ├── handoff.js             # §12 Handoff
│   │   └── downloads.js           # §13 Downloads
│   └── js/
│       ├── app.js                 # Entry point — inicializa tudo
│       ├── router.js              # SPA router (hash-based)
│       ├── sidebar.js             # Navegação lateral
│       ├── search.js              # Busca por substring
│       └── helpers.js             # Utilitários (copy, icons, code blocks)
└── assets/
    └── icons/                     # (ícones SVG inline em helpers.js)
```

## Páginas

| Seção | Página | Conteúdo |
|-------|--------|----------|
| §01 | Visão Geral | Hero, stats, cards de exploração |
| §02 | Princípios | 5 princípios de design |
| §03 | Logo | Marca, variantes, diretrizes |
| §04 | Cores | Paleta completa, swatches clicáveis |
| §05 | Tipografia | Escala, pesos, specimen ao vivo |
| §06 | Espaçamento | Escala base-4, régua visual |
| §07 | Iconografia | 17 ícones SVG, copiar ao clicar |
| §08 | Átomos | Button, Input, Tag, Toggle, Badge, Skeleton, Tooltip |
| §09 | Moléculas | Card, Alert, Tabs, Accordion, Stat |
| §10 | Organismos | Navbar, Hero, Footer |
| §11 | Acessibilidade | WCAG, contraste, foco, ARIA |
| §12 | Handoff | Guia para desenvolvedores |
| §13 | Downloads | Assets e template |

## Tipografia

- **Headlines e código:** [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Corpo:** [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans)

## Tokens

Todos os valores de design estão em `src/styles/tokens.css` como Custom Properties:

```css
/* Cores */
--color-orange-500: #FF6B2B;
--color-primary: var(--color-orange-500);

/* Tipografia */
--font-mono: 'JetBrains Mono', monospace;
--font-sans: 'IBM Plex Sans', sans-serif;

/* Espaçamento (base-4) */
--space-4: 1rem;    /* 16px */
--space-8: 2rem;    /* 32px */

/* Superfícies */
--surface-base: #0D0D0D;
--surface-1: #111111;
```

## Convenções

- Nenhum valor CSS hardcoded — tudo via `var(--token)`
- `border-radius` máximo de 10px (exceto `--radius-full` para pills)
- `prefers-reduced-motion: reduce` zera todas as durações
- Mobile-first com breakpoint em 768px

## Licença

MIT
