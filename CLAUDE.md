# EMBER Design System — Design Book

## Identity
- **Name**: EMBER
- **Tagline**: A design system built with fire and precision
- **Primary color**: `#FF6B2B` (orange) on dark `#0d0d0d`
- **Aesthetic**: Technical, minimal, dark-first

## Typography
- **Headlines & Code**: JetBrains Mono (Google Fonts)
- **Body**: IBM Plex Sans (Google Fonts)
- **NEVER use**: Inter, Roboto, or any other font

## Conventions
- All CSS values via `var(--token)` — zero hardcoded values
- CSS Custom Properties prefixed by category: `--color-*`, `--font-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--z-*`, `--motion-*`, `--surface-*`
- Spacing scale: base-4 (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96)
- Max border-radius: 10px (except `--radius-full: 9999px` for pills/circles)
- Section numbering: §01 through §13
- Mobile breakpoint: 768px
- Content max-width: 860px
- Sidebar width: 260px

## Architecture
- Pure HTML + CSS + vanilla JS — zero frameworks, zero build tools
- SPA via hash-based routing (`window.location.hash`)
- Each page is a JS module exporting a function that returns an HTML string
- CSS organized: tokens → base → layout → components (one file per component)

## Prohibitions
- No npm, no bundlers, no frameworks
- No hardcoded color/spacing/font values in CSS
- No Inter or Roboto fonts
- No border-radius > 10px (except radius-full)
- No `!important` unless absolutely necessary
- Respect `prefers-reduced-motion: reduce`
