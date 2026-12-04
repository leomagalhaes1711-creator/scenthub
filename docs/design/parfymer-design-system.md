# PARFYMER — Design System Specification

**Version:** 1.0  
**Status:** Draft  
**Last Updated:** 2025

---

## What This Supersedes
This document supersedes the previous ScentHub design system (ink/paper/smoke/mist palette) and becomes the single source of truth for the PARFYMER rebrand. All components, pages, and utilities must align with this specification.

## Where It's Linked From
- Referenced by: Frontend agent (implementation), QA agent (testing), UI/UX agent (design decisions)
- Linked from: `docs/design/parfymer-design-system.md` (this file)
- Imported by: `app/globals.css` (design tokens), `components/brand/` (logo system), all components

## User's Verbatim Instruction
> "PARFYMER — Reformulação da identidade visual e branding
> Quero atualizar a identidade visual do meu website de perfumes e estabelecer uma identidade de marca consistente, sofisticada e minimalista.
> O nome oficial da marca passa a ser PARFYMER.
> A inspiração visual é o luxo escandinavo, combinado com a estética editorial das perfumarias de nicho.
> Quero que o website transmita exclusividade, elegância, simplicidade e sofisticação, sem parecer uma loja online convencional.
> Utiliza a imagem de referência da identidade visual PARFYMER que forneci como principal orientação para o redesign."

---

# PARFYMER — Design System Specification

**Version:** 1.0  
**Status:** Draft  
**Last Updated:** 2025

---

## 1. BRAND IDENTITY

### Brand Essence
| Property | Value |
|----------|-------|
| **Brand Name** | PARFYMER |
| **Tagline** | PERFUMARIA |
| **Concept** | Perfumaria contemporânea, descoberta de fragrâncias e cultura olfativa |
| **Visual DNA** | Luxo escandinavo + editorial perfumaria de nicho |
| **Keywords** | Exclusividade, elegância, simplicidade, sofisticação, minimalismo intemporal |

### Brand Principles
- **Minimalismo intencional** — Cada elemento tem propósito
- **Tipografia como protagonista** — O nome PARFYMER é o hero
- **Espaço como luxo** — Generosidade no espaçamento
- **Materiais nobres** — Cores inspiradas em mármore, pedra, materiais nobres
- **Silêncio visual** — Sem ruído, sem gradientes exagerados, sem cores saturadas

---

## 2. LOGO SYSTEM

### 2.1 Logo Principal (Primary)

**Especificação:**
- **Texto:** `PARFYMER` em letras maiúsculas
- **Tipografia:** Serif elegante e fina (Cormorant Garamond, weight 300-400)
- **Tracking:** Generoso (letter-spacing: 0.15em - 0.2em)
- **Assinatura:** `PERFUMARIA` abaixo do nome, menor (0.4em), maiúsculas, tracking amplo (0.3em)
- **Cor:** `--color-black-soft` (#242321)
- **Alinhamento:** Centralizado ou alinhado à esquerda conforme contexto

**Estrutura SVG/CSS:**
```html
<div class="logo-primary">
  <span class="logo-name">PARFYMER</span>
  <span class="logo-tagline">PERFUMARIA</span>
</div>
```

**CSS Variables:**
```css
--logo-font-family: var(--font-display);
--logo-font-weight: 300;
--logo-letter-spacing: 0.15em;
--logo-tagline-font-size: 0.4em;
--logo-tagline-letter-spacing: 0.3em;
--logo-tagline-font-weight: 400;
```

---

### 2.2 Monograma (Monograma P)

**Especificação:**
- **Base:** Letra `P` geométrica
- **Construção:** Formas geométricas simples (círculo + haste vertical + braço horizontal)
- **Proporções:** Funciona em 16px (favicon) até grandes tamanhos
- **Estilo:** Mínimo, geométrico, elegante
- **Cor:** `--color-black-soft` (primária) / `--color-white` (versão negativa)

**SVG Viewbox:** `0 0 32 32`
**Path Construction:**
- Círculo base (ou quadrado arredondado)
- Haste vertical central
- Braço horizontal superior direito
- Espessura de traço consistente (2px em 32px)

### 2.3 Versão Circular (Secondary Badge)

**Especificação:**
- **Formato:** Circular
- **Centro:** Monograma P
- **Anel externo:** Texto `PARFYMER • PERFUMARIA` em arco
- **Proporções:** Diâmetro mínimo 48px
- **Uso:** Elementos gráficos, embalagens, favicon alternativo

### 2.4 Versão Negativa (Negative)

**Especificação:**
- **Cor:** `--color-white` (#FFFFFF)
- **Uso:** Fundos escuros (`--color-black-soft`, imagens escuras)
- **Mesmas proporções** do logo principal
- **Contraste:** WCAG AA mínimo 4.5:1

### 2.5 Implementação SVG/CSS

**CSS Variables para Logo System:**
```css
:root {
  --logo-font-family: var(--font-display);
  --logo-font-weight: 300;
  --logo-letter-spacing: 0.15em;
  --logo-tagline-font-size: 0.4em;
  --logo-tagline-letter-spacing: 0.3em;
  --logo-tagline-font-weight: 400;
  --logo-monogram-size: 32px; /* base size */
  --logo-circular-diameter: 64px;
  --logo-stroke-width: 2px;
}
```

**SVG Implementation Notes:**
- Todos os logos como inline SVG ou componentes React
- Sem arquivos de imagem externos (PNG/JPG)
- Escaláveis infinitamente via `viewBox`
- `currentColor` para herdar cor do pai
- `aria-hidden="true"` no SVG, `aria-label` no wrapper

---

## 3. COLOR SYSTEM

### 3.1 Core Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-ivory` | `#F2EFE9` | Fundo predominante (ivory/mármore) |
| `--color-white` | `#FFFFFF` | Fundos alternativos, cards |
| `--color-black-soft` | `#242321` | Tipografia principal, navegação, logos |
| `--color-stone-beige` | `#B8AA98` | Detalhes, separadores, acentos |
| `--color-warm-gray` | `#D8D3CB` | Bordas sutis, divisores |
| `--color-white` | `#FFFFFF` | Fundos alternativos |

### 3.2 Semantic Color Aliases
```css
:root {
  /* Backgrounds */
  --color-bg-primary: var(--color-ivory);
  --color-bg-secondary: var(--color-white);
  --color-bg-muted: #FAFAF8;
  
  /* Text */
  --color-text-primary: var(--color-black-soft);
  --color-text-secondary: #5A5650;
  --color-text-muted: #9E9890;
  --color-text-inverse: var(--color-white);
  
  /* Borders & Dividers */
  --color-border: var(--color-warm-gray);
  --color-border-strong: var(--color-stone-beige);
  --color-divider: var(--color-warm-gray);
  
  /* Interactive */
  --color-focus: var(--color-black-soft);
  --color-focus-ring: rgba(36, 35, 33, 0.3);
  
  /* Semantic */
  --color-error: #B91C1C;
  --color-success: #2E7D32;
  --color-warning: #B45309;
}
```

### 3.3 Usage Rules
| Token | Usage |
|-------|-------|
| `--color-ivory` | **Background principal** — 90% dos fundos |
| `--color-white` | Cards, modais, dropdowns |
| `--color-black-soft` | **Texto principal** — headings, body, links |
| `--color-stone-beige` | **Apenas detalhes** — separadores, acentos, badges |
| `--color-warm-gray` | Bordas, divisores, placeholders |
| `--color-black-soft` | **Nunca** usar para backgrounds |

---

## 4. TYPOGRAPHY SYSTEM

### 4.1 Font Families
```css
:root {
  --font-display: 'Cormorant Garamond', serif;    /* Headlines, logo, números grandes */
  --font-body: 'Helvetica Neue', sans-serif;      /* UI, body text, navegação */
  --font-alt: 'Bodoni Moda', serif;               /* Alternativa editorial */
}
```

### 4.2 Type Scale
| Token | Size (Desktop) | Size (Mobile) | Line Height | Weight | Tracking | Usage |
|-------|----------------|---------------|-------------|--------|----------|-------|
| `--text-display-1` | 72px / 4.5rem | 48px / 3rem | 1.0 | 300 | 0.15em | Hero headlines |
| `--text-display-2` | 48px / 3rem | 40px / 2.5rem | 1.05 | 300 | 0.1em | Section heroes |
| `--text-display-3` | 36px / 2.25rem | 32px / 2rem | 1.1 | 300 | 0.05em | Page titles |
| `--text-heading-1` | 30px / 1.875rem | 28px / 1.75rem | 1.15 | 400 | 0.02em | Section headers |
| `--text-heading-2` | 24px / 1.5rem | 22px / 1.375rem | 1.2 | 400 | 0.01em | Subsections |
| `--text-heading-3` | 20px / 1.25rem | 18px / 1.125rem | 1.3 | 500 | 0 | Card titles |
| `--text-body-lg` | 18px / 1.125rem | 17px / 1.0625rem | 1.65 | 400 | 0 | Lead paragraphs |
| `--text-body` | 16px / 1rem | 16px / 1rem | 1.65 | 400 | 0 | Body text |
| `--text-body-sm` | 14px / 0.875rem | 14px / 0.875rem | 1.55 | 400 | 0 | Secondary text |
| `--text-small` | 13px / 0.8125rem | 13px / 0.8125rem | 1.5 | 400 | 0.01em | Captions, meta |
| `--text-caption` | 12px / 0.75rem | 12px / 0.75rem | 1.4 | 500 | 0.08em | Labels, tags, meta |
| `--text-micro` | 11px / 0.6875rem | 11px / 0.6875rem | 1.4 | 500 | 0.1em | Legal, copyright |

### 4.3 Font Loading
```html
<!-- Em app/layout.tsx -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Helvetica+Neue:wght@300;400;500;600&display=swap" rel="stylesheet" />
```
Or via `next/font`:
```typescript
import { Cormorant_Garamond, Helvetica_Neue } from 'next/font/google';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const helvetica = Helvetica_Neue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});
```

---

## 5. SPACING SYSTEM

### 5.1 Base Unit: 8px
```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;  /* 4px  */
  --space-2: 0.5rem;   /* 8px  */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.5rem;   /* 24px */
  --space-6: 2rem;     /* 32px */
  --space-8: 3rem;     /* 48px */
  --space-10: 4rem;    /* 64px */
  --space-12: 5rem;    /* 80px */
  --space-16: 6rem;    /* 96px */
  --space-20: 8rem;    /* 128px */
  --space-24: 10rem;   /* 160px */
}
```

### 5.2 Usage Guidelines
| Token | Usage |
|-------|-------|
| `--space-1` | Micro gaps, icon gaps |
| `--space-2` | Inline gaps, button padding x |
| `--space-3` | Component internal padding |
| `--space-4` | **Base unit** — card padding, gap padrão |
| `--space-5` | Section vertical rhythm, card gaps |
| `--space-6` | Section vertical spacing |
| `--space-8` | Section separation, page margins |
| `--space-10` | Major section breaks |
| `--space-12` | Hero sections, page heroes |

---

## 6. SHADOWS & ELEVATION

```css
:root {
  --shadow-xs: 0 1px 2px rgba(36, 35, 33, 0.03);
  --shadow-sm: 0 2px 8px rgba(36, 35, 33, 0.04);
  --shadow-md: 0 8px 24px rgba(36, 35, 33, 0.05);
  --shadow-lg: 0 16px 48px rgba(36, 35, 33, 0.06);
  --shadow-xl: 0 24px 64px rgba(36, 35, 33, 0.07);
  
  /* Specialized */
  --shadow-card: 0 4px 16px rgba(36, 35, 33, 0.04);
  --shadow-card-hover: 0 12px 32px rgba(36, 35, 33, 0.08);
  --shadow-dropdown: 0 8px 32px rgba(36, 35, 33, 0.08);
  --shadow-modal: 0 24px 64px rgba(36, 35, 33, 0.12);
  --shadow-focus: 0 0 0 3px rgba(36, 35, 33, 0.3);
  
  /* Inner */
  --shadow-inner: inset 0 1px 2px rgba(36, 35, 33, 0.03);
}
```

### Usage
| Shadow | Usage |
|--------|-------|
| `--shadow-xs` | Inputs, buttons resting |
| `--shadow-sm` | Cards resting, buttons |
| `--shadow-md` | Cards hover, dropdowns |
| `--shadow-lg` | Modals, drawers |
| `--shadow-card` | **Perfume cards default** |
| `--shadow-card-hover` | **Perfume cards hover** |
| `--shadow-dropdown` | Dropdowns, megamenu |
| `--shadow-modal` | Modals, dialogs |
| `--shadow-focus` | Focus rings |

---

## 7. BORDER RADIUS

```css
:root {
  --radius-none: 0;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 20px;
  --radius-3xl: 24px;
  --radius-full: 9999px;
}
```

### Usage
| Token | Usage |
|-------|-------|
| `--radius-sm` | Badges, tags, small buttons |
| `--radius-md` | **Default** — inputs, buttons, cards |
| `--radius-lg` | **Cards**, modals, dropdowns |
| `--radius-xl` | **Perfume cards**, hero images |
| `--radius-2xl` | Hero images, large modals |
| `--radius-full` | Pills, avatars, pills |

---

## 8. ANIMATIONS & TRANSITIONS

### 8.1 Duration
```css
:root {
  --duration-instant: 0ms;
  --duration-fast: 100ms;
  --duration-fast-plus: 150ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;
  --duration-slow-plus: 400ms;
  --duration-slow-plus-plus: 500ms;
}
```

### 8.2 Easing
```css
:root {
  --ease-linear: linear;
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Brand-specific */
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);  /* Brand standard */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);       /* Springy, playful */
  --ease-gentle: cubic-bezier(0.25, 0.46, 0.45, 0.94);   /* Gentle entrance */
}
```

### 8.3 Standard Transitions
```css
:root {
  --transition-fast: 100ms var(--ease-out);
  --transition-base: 200ms var(--ease-out);
  --transition-slow: 300ms var(--ease-out);
  --transition-smooth: 300ms var(--ease-smooth);
}
```

### Usage Guidelines
| Element | Transition |
|---------|------------|
| Hover states (color, bg) | `--transition-fast` |
| Scale transforms (hover) | `--duration-fast` + `--ease-spring` |
| Card hover (scale + shadow) | `--duration-base` + `--ease-smooth` |
| Fade in/out | `--duration-base` |
| Modal/drawer enter | `--duration-slow` + `--ease-gentle` |
| Page transitions | `--duration-slow-plus` + `--ease-gentle` |
| Staggered reveals | `--duration-base` + stagger delay |

---

## 9. Z-INDEX SCALE

```css
:root {
  --z-hide: -1;
  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal-backdrop: 300;
  --z-modal: 400;
  --z-tooltip: 500;
  --z-toast: 600;
  --z-navbar: 1000;
}
```

---

## 10. COMPONENT SPECIFICATIONS

### 10.1 Navbar
```tsx
// Structure
<header className="navbar">
  <div className="navbar-container">
    <Logo />
    <NavLinks />
    <AuthActions />
    <MobileMenuButton />
  </div>
</header>

// Styles
.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-navbar);
  height: 72px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.navbar.scrolled {
  box-shadow: var(--shadow-sm);
}

// Logo
.logo-primary {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: 1.5rem; /* 24px */
  letter-spacing: 0.15em;
  color: var(--color-black-soft);
}

.logo-tagline {
  font-size: 0.7rem; /* 0.4em of 1.5rem = 0.6rem ~ 10px */
  letter-spacing: 0.3em;
  text-transform: uppercase;
  font-weight: 400;
  color: var(--color-text-muted);
}
```

### 10.2 Mega Menu
```tsx
// Desktop: Hover-triggered, full-width panel below navbar
// Mobile: Click-triggered accordion drawer

.megamenu-panel {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  padding: var(--space-8) var(--space-6);
  
  // Animation
  animation: slideDown 300ms var(--ease-gentle);
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

// Categories grid
.megamenu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}

.category-card {
  text-align: center;
  padding: var(--space-4);
  transition: transform 200ms ease;
}

.category-card:hover {
  transform: translateY(-4px);
}

.category-image {
  aspect-ratio: 4/3;
  border-radius: var(--radius-xl);
  overflow: hidden;
  margin-bottom: var(--space-3);
}

.category-label {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--color-black-soft);
}
```

### 10.3 Perfume Wall (The Core Experience)

```tsx
// PerfumeWall — Main container
.perfume-wall {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
  padding: var(--space-8) 0;
}

// Shelf (row)
.perfume-shelf {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: var(--space-6);
}

@media (min-width: 480px) { .perfume-shelf { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 768px) { .perfume-shelf { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .perfume-shelf { grid-template-columns: repeat(4, 1fr); } }
@media (min-width: 1400px) { .perfume-shelf { grid-template-columns: repeat(5, 1fr); } }

// Perfume Bottle (The hero element)
.perfume-bottle {
  aspect-ratio: 4/5;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-gray-100);
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}

.perfume-bottle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}

.perfume-card:hover .perfume-bottle img {
  transform: scale(1.03);
}

// Hover Card (Smart positioned)
.hover-card {
  position: fixed;
  width: 320px;
  max-height: 420px;
  background: white;
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--color-border);
  z-index: 50;
  animation: cardEnter 250ms var(--ease-gentle);
}

@keyframes cardEnter {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
```

### 10.4 Perfume Detail Page
```tsx
// Layout
.perfume-detail {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-10);
}

@media (min-width: 1024px) {
  .perfume-detail {
    grid-template-columns: 1.2fr 1fr;
    align-items: start;
  }
}

// Hero Image
.perfume-hero-image {
  aspect-ratio: 4/5;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  background: var(--color-gray-100);
}

// Olfactory Pyramid
.olfactory-pyramid {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.pyramid-tier {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
}

.tier-header {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.tier-label {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 500;
}

.tier-subtitle {
  color: var(--color-text-muted);
  font-size: 0.75rem;
}

.note-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.note-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: var(--color-gray-100);
  border: 1px solid var(--color-border);
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text-primary);
}

.note-chip::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--category-color);
}
```

### 10.5 Cards (Perfume, Category, Review)
```css
.card-perfume {
  display: block;
  text-decoration: none;
  color: inherit;
  transition: transform 200ms ease;
}

.card-perfume:hover {
  transform: translateY(-4px);
}

.card-perfume-image {
  aspect-ratio: 4/5;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-gray-100);
}

.card-perfume-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}

.card-perfume:hover .card-perfume-image img {
  transform: scale(1.03);
}

.card-perfume-info {
  margin-top: 1rem;
  text-align: center;
}

.card-perfume-name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--color-black-soft);
  transition: color 0.2s;
}

.card-perfume:hover .card-perfume-name {
  color: var(--color-stone-beige);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}
```

### 10.6 Forms & Inputs
```css
.input-base {
  width: 100%;
  padding: 12px 16px;
  font-size: 1rem;
  font-family: var(--font-body);
  color: var(--color-black-soft);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.input-base:focus {
  outline: none;
  border-color: var(--color-black-soft);
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}

.input-base::placeholder {
  color: var(--color-text-muted);
}

.label-base {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-black-soft);
  margin-bottom: 6px;
}
```

### 10.6 Buttons
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: var(--radius-md);
  padding: 12px 24px;
  transition: all 150ms ease;
  cursor: pointer;
  border: none;
  text-decoration: none;
}

.btn-primary {
  background: var(--color-black-soft);
  color: var(--color-white);
  border: 1px solid var(--color-black-soft);
}

.btn-primary:hover {
  background: var(--color-black);
}

.btn-secondary {
  background: transparent;
  color: var(--color-black-soft);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  background: var(--color-gray-100);
  border-color: var(--color-border-strong);
}

.btn-ghost {
  background: transparent;
  color: var(--color-text-secondary);
  border: none;
}

.btn-ghost:hover {
  color: var(--color-black-soft);
  background: var(--color-gray-100);
}

.btn-icon {
  padding: 10px;
  border-radius: var(--radius-full);
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

---

## 11. RESPONSIVE BREAKPOINTS

```css
:root {
  --bp-sm: 640px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
  --bp-2xl: 1536px;
}

@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### Perfume Wall Columns per Breakpoint
| Breakpoint | Columns | Items per Shelf |
|------------|---------|-----------------|
| < 480px | 1 | 1 |
| 480px - 767px | 2 | 2 |
| 768px - 1023px | 3 | 3 |
| 1024px - 1279px | 4 | 4 |
| 1280px - 1535px | 5 | 5 |
| ≥ 1536px | 5-6 | 5 |

---

## 12. ACCESSIBILITY (WCAG 2.2 AA)

### 12.1 Color Contrast
| Combination | Ratio | Status |
|-------------|-------|--------|
| `#242321` on `#F2EFE9` | 12.8:1 | ✅ AAA |
| `#242321` on `#FFFFFF` | 15.3:1 | ✅ AAA |
| `#5A5650` on `#F2EFE9` | 6.8:1 | ✅ AA |
| `#9E9890` on `#F2EFE9` | 3.2:1 | ⚠️ Large text only |
| `#B8AA98` on `#F2EFE9` | 2.1:1 | ❌ Decorative only |

### 12.2 Focus Visible
```css
*:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

*:focus:not(:focus-visible) {
  outline: none;
}

button:focus-visible,
a:focus-visible,
[role="button"]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
}
```

### 12.3 Focus Order
- Logical tab order following visual hierarchy
- Skip link: `<a href="#main" class="skip-link">Pular para conteúdo principal</a>`
- Modal focus trap
- Dropdown focus trap

### 12.4 ARIA & Semantic HTML
- `role="dialog"` + `aria-modal="true"` + `aria-labelledby` for modals
- `role="menu"` + `role="menuitem"` for menus
- `aria-label` / `aria-labelledby` for icon buttons
- `aria-expanded` / `aria-controls` for dropdowns
- `aria-live="polite"` for toasts
- `aria-live="assertive"` for errors

### 12.5 Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 13. PAGE-LEVEL SPECIFICATIONS

### 13.1 Homepage
```tsx
// Layout
<main>
  <HeroSection />           {/* Full viewport height, hero carousel */}
  <FeaturedSection />       {/* "Novidades", "Mais Vendidos", "Tendências" */}
  <NewsletterSection />     {/* Soft CTA */}
  <Footer />
</main>

// Hero Section
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-ivory);
  position: relative;
  overflow: hidden;
}

.hero-content {
  max-width: 720px;
  text-align: center;
  padding: var(--space-6);
}

.hero-title {
  font-size: var(--text-display-1);
  line-height: 1.0;
  letter-spacing: -0.02em;
}

.hero-subtitle {
  font-size: var(--text-body-lg);
  color: var(--color-text-secondary);
  margin-top: var(--space-4);
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
}
```

### 13.2 Perfumes Listing Page
```tsx
// Layout
<div className="perfumes-page">
  <PageHeader />
  <FilterSidebar />           {/* Desktop: sticky left | Mobile: drawer */}
  <PerfumeWall />             {/* Main content */}
  <Pagination />
</div>

// FilterSidebar (Desktop)
.filter-sidebar {
  position: sticky;
  top: 100px; /* below navbar */
  height: fit-content;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  padding: var(--space-6);
  background: var(--color-white);
  border-right: 1px solid var(--color-border);
}

// Mobile: Drawer from left
.filter-drawer {
  position: fixed;
  inset: 0 0 0 auto;
  width: 85%;
  max-width: 320px;
  background: white;
  z-index: 50;
  transform: translateX(-100%);
  transition: transform 300ms var(--ease-gentle);
}

.filter-drawer.open {
  transform: translateX(0);
}
```

### 13.3 Perfume Detail Page
```tsx
// Layout: Two-column on desktop, stacked on mobile
// Left: Hero image + basic info + pyramid
// Right: Description, reviews, similar

// SEO Meta
<meta property="og:title" content={`${perfume.name} | PARFYMER`} />
<meta property="og:description" content={perfume.description} />
<meta property="og:image" content={perfume.imageUrl} />
<meta property="og:type" content="website" />
```

### 13.4 Profile & Favorites
```tsx
// Profile
.profile-page {
  max-width: 600px;
  margin: 0 auto;
  padding: var(--space-10) var(--space-4);
}

// Favorites Grid
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-6);
}
```

---

## 14. IMPLEMENTATION CHECKLIST

### Phase 1: Foundation
- [ ] Update `app/globals.css` with new design tokens
- [ ] Update `app/layout.tsx` with new fonts
- [ ] Create `components/brand/` logo components
- [ ] Update `tsconfig.json` paths

### Phase 2: Core Components
- [ ] `components/brand/Logo.tsx` (4 variants)
- [ ] `components/brand/LogoMonogram.tsx`
- [ ] `components/brand/LogoCircular.tsx`
- [ ] `components/brand/LogoNegative.tsx`
- [ ] `components/brand/index.ts`

### Phase 3: Layout & Navigation
- [ ] `components/site-layout/navbar.tsx`
- [ ] `components/site-layout/mega-menu.tsx`
- [ ] `components/site-layout/footer.tsx`
- [ ] `components/site-layout/auth-links.tsx`

### Phase 4: Perfume Wall & Components
- [ ] `components/perfume/PerfumeWall.tsx`
- [ ] `components/perfume/PerfumeShelf.tsx`
- [ ] `components/perfume/PerfumeBottle.tsx`
- [ ] `components/perfume/PerfumeHoverCard.tsx`
- [ ] `components/perfume/PerfumeImage.tsx`
- [ ] `components/perfume/PerfumeNotes.tsx`
- [ ] `components/perfume/PerfumeShelf.tsx`
- [ ] `components/perfume/PerfumeWallSkeleton.tsx`

### Phase 5: Pages
- [ ] `app/page.tsx` (Homepage)
- [ ] `app/perfumes/page.tsx` (Listing + filters)
- [ ] `app/perfumes/[id]/page.tsx` (Detail)
- [ ] `app/profile/page.tsx`
- [ ] `app/favorites/page.tsx`
- [ ] `app/login/page.tsx`
- [ ] `app/register/page.tsx`

### Phase 6: Refinement
- [ ] Mega Menu hover/click interactions
- [ ] Perfume hover card smart positioning
- [ ] Staggered page load animations
- [ ] Mobile drawer/accordion behaviors
- [ ] Focus management (modals, drawers)
- [ ] Reduced motion support

### Phase 7: Polish
- [ ] Font loading optimization (`next/font`)
- [ ] Image optimization (`next/image`)
- [ ] SEO metadata on all pages
- [ ] Sitemap & robots.txt
- [ ] 404 page
- [ ] Error boundaries

---

## 15. QUALITY GATES

### Pre-commit
- [ ] `npm run lint` passes
- [ ] `npm run type-check` passes
- [ ] `npm run test` passes

### Pre-deploy
- [ ] `npm run build` succeeds
- [ ] Lighthouse CI: Perf > 90, A11y > 95, Best Practices > 90, SEO > 90
- [ ] Visual regression: 0 diffs
- [ ] A11y audit: 0 violations WCAG 2.2 AA

---

**End of Specification**