# Design Tokens

Si CONTEXTO §4 tiene valores → usar. Si vacío → proponer y confirmar.

## Colores
| Token | Hex | Tailwind |
|-------|-----|----------|
| primary | #722F37 | bg-primary |
| primary-dark | #4A1E24 | bg-primary-dark |
| secondary | #D4AF37 | bg-secondary |
| accent | #F5F5DC | bg-accent |
| bg-primary | #0F0F0F | bg-bg-primary |
| bg-secondary | #1A1A1A | bg-bg-secondary |
| text-primary | #FFFFFF | text-text-primary |
| text-secondary | #A1A1AA | text-text-secondary |

## Fuentes
| Uso | Fuente | CSS var | Tailwind |
|-----|--------|---------|----------|
| Títulos | Playfair Display | --font-heading | font-heading |
| Cuerpo | Inter | --font-body | font-body |

## next/font (layout.tsx)
```typescript
import { Playfair_Display } from 'next/font/google'
import { Inter } from 'next/font/google'
const heading = Playfair_Display({ subsets: ['latin'], variable: '--font-heading' })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
```

## globals.css (@theme)
```css
@import "tailwindcss";
@theme {
  --color-primary: #722F37;
  --color-primary-dark: #4A1E24;
  --color-secondary: #D4AF37;
  --color-accent: #F5F5DC;
  --color-bg-primary: #0F0F0F;
  --color-bg-secondary: #1A1A1A;
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #A1A1AA;
  --font-family-heading: var(--font-heading), serif;
  --font-family-body: var(--font-body), sans-serif;
  --font-size-hero: clamp(3rem, 2.5rem + 4vw, 5rem);
  --font-size-display: clamp(2.25rem, 1.6rem + 2.5vw, 3.5rem);
}
```

## shadcn/ui variants
| Componente | Variant | Uso |
|-----------|---------|-----|
| Button | default (lg) | CTA primario |
| Button | outline | CTA secundario |
| Button | ghost | Nav links |
| Card | default | Beneficios, testimonios |
| Accordion | single, collapsible | FAQ |
| Sheet | side="right" | Menú mobile |
| Carousel | default | Testimonios, galería |
| Badge | default | Labels |
