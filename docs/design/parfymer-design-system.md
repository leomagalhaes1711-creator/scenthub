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