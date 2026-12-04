# Perfume Wall - QA Test Plan

## Overview
Comprehensive testing for the Perfume Wall feature on ScentHub, covering visual regression, accessibility (WCAG 2.2 AA), performance, cross-browser/device compatibility, and critical user flows.

---

## 1. Visual Regression Test Scenarios

### Components to Test
| Component | States | Viewports | Themes |
|-----------|--------|-----------|--------|
| **PerfumeWall** (grid on `/perfumes`) | Default, Loading (skeletons), Empty, Error, Filtered | 375, 768, 1024, 1440, 1920 | Light only |
| **PerfumeBottle** (SVG) | Default, 3 variants (0,1,2), Different liquid colors | 375, 768, 1024 | Light only |
| **PerfumeCard** | Default, Hover, Focus, With/without rating, With/without image | 375, 768, 1024, 1440 | Light only |
| **HoverCard** (if implemented) | Open, Keyboard focus, Touch | 375, 768, 1024 | Light only |
| **PerfumeDetailPage** (`/perfumes/[id]`) | Default, No image (SVG fallback), No notes, No reviews, Similar empty | 375, 768, 1024, 1440 | Light only |
| **FilterSidebar** | Closed, Open (desktop), Open (mobile drawer), Expanded categories/brands | 375, 768, 1024 | Light only |
| **MegaMenu** | Closed, Hover open (desktop), Click open (mobile), Keyboard nav | 375, 768, 1024 | Light only |

### Visual Regression Tolerances
- **Pixel threshold**: 0.1% difference
- **Antialiasing**: Allow 1px variance on edges
- **Font rendering**: Use consistent font loading (wait for fonts)

### Baseline Management
- Store baselines in `tests/perfume-wall/baselines/`
- Update only on approved design changes (PR with design review)
- Tag baselines with version/commit hash

---

## 2. Accessibility Test Cases (WCAG 2.2 AA)

### Semantic HTML Structure
- [ ] Page has single `<h1>` (perfume name on detail, "Todos os perfumes" on listing)
- [ ] Heading hierarchy: h1 → h2 → h3 (no skipped levels)
- [ ] Landmarks: `<main>`, `<nav>`, `<aside>` (filters), `<header>`, `<footer>`
- [ ] Lists: `<ul>`/`<ol>` for filter options, perfume grid uses articles
- [ ] Perfume cards: `<article>` with `<h3>` for name

### Keyboard Navigation
- [ ] **Tab order**: Logical flow (nav → search → filters → perfume grid → pagination → footer)
- [ ] **Focus visible**: All interactive elements have 2px solid black focus ring with 2px offset
- [ ] **Skip links**: "Saltar para conteúdo principal" at top of page
- [ ] **Escape handling**: Closes MegaMenu, FilterSidebar drawer, any modals
- [ ] **Arrow keys**: HeroStage carousel (←/→), MegaMenu category selection
- [ ] **Enter/Space**: Activates buttons, checkboxes, links
- [ ] **Tab trapping**: Focus trapped in mobile FilterSidebar drawer when open

### ARIA Compliance
- [ ] **MegaMenu**: `role="menu"`, `aria-label`, trigger has `aria-expanded`, `aria-haspopup`, `aria-controls`
- [ ] **FilterSidebar**: `role="complementary"`, `aria-label`, mobile button has `aria-expanded`, `aria-controls`
- [ ] **Checkboxes/Radios**: Native inputs with `sr-only`, labels clickable
- [ ] **HeroStage**: `role="region"`, `aria-roledescription="carousel"`, `aria-label`, live region for slide announcements
- [ ] **PerfumeCard**: Link has `aria-label` with name + brand
- [ ] **FavoriteButton**: `aria-pressed` state, `aria-label` indicates add/remove
- [ ] **RatingStars**: `role="img"`, `aria-label` with rating value
- [ ] **Live regions**: Filter results count, carousel slide changes

### Color Contrast (Neutral Palette)
| Element | Foreground | Background | Required | Actual |
|---------|-----------|------------|----------|--------|
| Body text | #0a0a0a (black) | #ffffff | 4.5:1 | ~19:1 ✓ |
| Muted text | #737373 (gray-500) | #ffffff | 4.5:1 | ~5.6:1 ✓ |
| Subtle text | #a3a3a3 (gray-400) | #ffffff | 4.5:1 | ~3.9:1 ✗ (large text only) |
| Borders | #e5e5e5 (gray-200) | #ffffff | 3:1 (UI) | ~1.3:1 ✗ |
| Focus ring | #0a0a0a | #ffffff | 3:1 | ~19:1 ✓ |
| Button primary | #ffffff | #0a0a0a | 4.5:1 | ~19:1 ✓ |
| Button secondary | #0a0a0a | transparent + border | 4.5:1 | ~19:1 ✓ |
| Selected filter chip | #ffffff | #0a0a0a | 4.5:1 | ~19:1 ✓ |
| Unselected filter chip | #0a0a0a | #ffffff + border | 4.5:1 | ~19:1 ✓ |

**Action Items**: Fix gray-400 text on white (use gray-500 minimum), fix border contrast (use gray-300 minimum)

### Focus Management
- [ ] **MegaMenu**: Focus moves to first category on open, trapped within menu, returns to trigger on close
- [ ] **FilterSidebar (mobile)**: Focus moves to close button on open, trapped in drawer, returns to trigger on close
- [ ] **HeroStage**: Focus stays on carousel controls, arrow keys navigate
- [ ] **PerfumeDetail**: Back link focusable, favorite button focusable
- [ ] **Modals/Dialogs**: Focus trap, restore on close (if any implemented)

### Screen Reader Testing (NVDA/VoiceOver)
- [ ] **Home → Perfumes**: Announces page title, filter state, result count
- [ ] **Perfume grid**: Each card announces name, brand, rating (if any)
- [ ] **HeroStage**: Announces slide changes, perfume name, notes
- [ ] **Detail page**: Announces pyramid structure, notes with categories
- [ ] **FilterSidebar**: Announces filter changes, active filter count
- [ ] **MegaMenu**: Announces category selection, expanded state

---

## 3. Performance Budgets

### Core Web Vitals (Perfumes Page `/perfumes`)
| Metric | Budget | Measurement |
|--------|--------|-------------|
| **LCP** | < 2.5s | Largest perfume image or hero |
| **INP** | < 200ms | Filter interactions, card clicks |
| **CLS** | < 0.1 | Grid layout, image loading, skeleton → content |

### Lighthouse Scores (Minimum)
| Category | Score |
|----------|-------|
| Performance | > 90 |
| Accessibility | > 95 |
| Best Practices | > 90 |
| SEO | > 90 |

### Bundle Size Budgets
| Asset | Budget (gzipped) |
|-------|------------------|
| Total JS (perfumes page) | < 170 KB |
| Total CSS | < 50 KB |
| PerfumeBottle SVG component | < 5 KB |
| FilterSidebar | < 15 KB |

### Image Optimization
- [ ] All perfume images use `next/image` with `fill` + `sizes`
- [ ] Images served as WebP/AVIF (Supabase/Next.js automatic)
- [ ] `priority` on first 4 perfume cards (above fold)
- [ ] `lazy` loading for below-fold images
- [ ] Proper `sizes` attribute: `(min-width: 768px) 45vw, 90vw`
- [ ] Aspect ratio 4:5 maintained (no layout shift)
- [ ] SVG fallback (PerfumeBottle) inlines, no extra request

### Animation Performance
- [ ] 60fps on all transitions (hover scale, filter drawer, mega menu)
- [ ] `prefers-reduced-motion` respected (animations disabled)
- [ ] No layout-triggering animations (transform/opacity only)
- [ ] GPU acceleration where appropriate (`will-change` or transform)

### Server Timing
- [ ] TTFB < 600ms
- [ ] Streaming SSR for perfume grid
- [ ] Suspense boundaries for independent data fetching

---

## 4. Cross-Browser/Device Matrix

### Desktop Browsers (Latest 2 Versions)
| Browser | Windows | macOS | Linux |
|---------|---------|-------|-------|
| Chrome | ✓ | ✓ | ✓ |
| Firefox | ✓ | ✓ | ✓ |
| Safari | N/A | ✓ | N/A |
| Edge | ✓ | ✓ | ✓ |

### Mobile/Tablet
| Device | Browser | Viewport |
|--------|---------|----------|
| iPhone SE/13/15 | Safari | 375×667, 390×844, 393×852 |
| Android (Pixel) | Chrome | 375×667, 412×915 |
| iPad | Safari | 768×1024, 820×1180 |
| Android Tablet | Chrome | 768×1024, 800×1280 |

### Responsive Breakpoints (Test All)
| Breakpoint | Grid Columns | Sidebar |
|------------|--------------|---------|
| 375px (mobile) | 2 | Drawer |
| 768px (tablet) | 3 | Sticky left |
| 1024px (laptop) | 4 | Sticky left |
| 1440px (desktop) | 4 | Sticky left |
| 1920px (large) | 4 | Sticky left |

### Touch Targets (Minimum 44×44px)
- [ ] MegaMenu trigger
- [ ] MegaMenu category cards/links
- [ ] FilterSidebar mobile trigger
- [ ] FilterSidebar checkboxes/chips (check: 44×44 hit area)
- [ ] FilterSidebar "Mostrar mais" buttons
- [ ] PerfumeCard link (entire card)
- [ ] HeroStage prev/next buttons
- [ ] FavoriteButton
- [ ] Pagination (if any)
- [ ] Back link on detail page

---

## 5. Critical User Flows (E2E)

### Flow 1: Home → Hero → Perfume Detail
1. Load `/` (home page)
2. HeroStage displays featured perfume
3. Wait for auto-advance or click next arrow
4. Click perfume image or "Explorar" → navigates to `/perfumes/[id]`
5. Detail page loads: image, pyramid, reviews, similar perfumes
6. Verify no layout shift during load

### Flow 2: Search/Filter → Results → Detail
1. Load `/perfumes`
2. Type in search bar → URL updates with `?q=...`
3. Open FilterSidebar (mobile: drawer, desktop: sticky)
4. Select category (e.g., "Floral") → URL updates
5. Select brand → URL updates
6. Select min rating → URL updates
7. Click "Aplicar" → results filter
8. Verify results count updates
9. Click "Limpar filtros" → returns to all perfumes
10. Click a perfume card → detail page
11. Browser back → returns to filtered results (URL preserved)

### Flow 3: Auth → Profile → Favorites
1. Click "Entrar" → `/login`
2. Login with valid credentials
3. Redirect to `/perfumes` or previous page
4. Click favorite button on perfume card → adds to favorites
5. Navigate to `/profile` → see profile info
6. Navigate to `/favorites` → see favorited perfume
7. Click favorite button again → removes from favorites
8. Verify persistence across sessions

### Flow 4: Review/Comment CRUD
1. On perfume detail page (logged in)
2. Rate perfume (1-5 stars) → submit
3. Write comment → submit
4. Verify review appears in list
5. Edit review → update
6. Delete review → confirm → removed
7. Verify real-time updates (if implemented)

### Flow 5: MegaMenu Interaction
**Desktop:**
1. Hover "Perfumes" in navbar → MegaMenu opens
2. Hover between categories → image updates, active state changes
3. Click category → navigates to filtered `/perfumes`
4. Move mouse away → menu closes after 150ms delay
5. Keyboard: Tab to "Perfumes", Enter → opens, Arrow keys navigate, Enter → selects

**Mobile:**
1. Tap "Perfumes" → accordion opens
2. Tap category → navigates
3. Tap outside or "Perfumes" again → closes
4. ESC key → closes

### Flow 6: Keyboard-Only Navigation Through Wall
1. Load `/perfumes`
2. Tab to search input → type
3. Tab to FilterSidebar (desktop) or mobile trigger
4. Tab through filters (checkboxes, radios, select)
5. Tab to "Aplicar" → Enter
6. Tab to first perfume card
6. Arrow keys (if grid navigation) or Tab through cards
7. Enter on card → detail page
8. Tab through detail page elements
9. ESC on any open overlay → closes

### Flow 7: Mobile Touch Interactions
1. Load `/perfumes` on mobile viewport
2. Swipe/scroll through perfume grid → 60fps
3. Tap perfume card → detail page
4. Swipe back (browser gesture) → returns to grid
5. Open FilterSidebar → drawer slides in
6. Tap filters → chips highlight
7. Tap "Aplicar" → drawer closes, results update
8. Pull-to-refresh → reloads

### Flow 8: Scroll Performance with Many Bottles
1. Load `/perfumes` with 50+ perfumes
2. Scroll rapidly to bottom
3. Verify no jank (60fps)
4. Verify images lazy-load correctly
5. Verify skeletons don't cause layout shift
6. Scroll back up → images cached

---

## 6. Error States to Test

| Page/Component | Error State | Expected Behavior |
|----------------|-------------|-------------------|
| `/perfumes` | Supabase connection failed | Toast/error message, retry button |
| `/perfumes` | No results for filter | "Nenhum perfume encontrado" + "Limpar filtros" link |
| `/perfumes/[id]` | Perfume not found | 404 page (not-found.tsx) |
| `/perfumes/[id]` | Server Action failure (favorite/review) | Inline error, retry |
| PerfumeCard | Image fails to load | SVG fallback (PerfumeBottle) shows |
| HeroStage | No hero items | Section hidden |
| FilterSidebar | No brands/categories | Section hidden or disabled |

---

## 7. Testing Tools & Setup

### Playwright Configuration
- **Config**: `tests/playwright.config.ts`
- **Projects**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Visual Regression**: `@playwright/test` screenshot comparison
- **Accessibility**: `axe-core` + `@playwright/test` integration
- **Performance**: Lighthouse CI integration

### Test File Structure
```
tests/
├── playwright.config.ts
├── perfume-wall/
│   ├── TEST_PLAN.md
│   ├── baselines/                 # Visual regression baselines
│   ├── visual/
│   │   ├── perfume-wall.spec.ts
│   │   ├── perfume-bottle.spec.ts
│   │   ├── perfume-card.spec.ts
│   │   ├── perfume-detail.spec.ts
│   │   ├── filter-sidebar.spec.ts
│   │   └── mega-menu.spec.ts
│   ├── accessibility/
│   │   ├── a11y-audit.spec.ts
│   │   ├── keyboard-nav.spec.ts
│   │   └── screen-reader.spec.ts
│   ├── performance/
│   │   ├── lighthouse.spec.ts
│   │   ├── core-web-vitals.spec.ts
│   │   └── bundle-size.spec.ts
│   ├── cross-browser/
│   │   └── device-matrix.spec.ts
│   ├── e2e/
│   │   ├── home-to-detail.spec.ts
│   │   ├── search-filter.spec.ts
│   │   ├── auth-favorites.spec.ts
│   │   ├── review-crud.spec.ts
│   │   ├── mega-menu.spec.ts
│   │   ├── keyboard-only.spec.ts
│   │   ├── mobile-touch.spec.ts
│   │   └── scroll-performance.spec.ts
│   └── utils/
│       ├── test-helpers.ts
│       ├── a11y-helpers.ts
│       └── perf-helpers.ts
```

---

## 8. Acceptance Criteria (Block Merge On)

| Category | Blocker |
|----------|---------|
| **Visual Regression** | Any pixel diff > 0.1% on baseline comparison |
| **Accessibility** | Any axe-core violation (WCAG 2.2 AA), missing focus visible, contrast failures |
| **Performance** | LCP > 2.5s, INP > 200ms, CLS > 0.1, Lighthouse Perf < 90, A11y < 95 |
| **Critical Flows** | Any E2E flow failure (Flaky: retry 2x, then block) |
| **Cross-Browser** | Functional failure on any supported browser/device |
| **Code Quality** | TypeScript errors, ESLint errors, Prettier formatting |

---

## 9. Reporting

### Test Reports Generated
- **Visual Regression**: HTML report with side-by-side diffs
- **Accessibility**: Violations list with WCAG criterion, element selector, remediation
- **Performance**: Lighthouse JSON + HTML, Core Web Vitals metrics
- **E2E**: JUnit XML + HTML report with traces, screenshots, videos on failure

### Artifacts on Failure
- Screenshot at failure point
- Video recording of test
- Playwright trace (`.zip`)
- Console logs
- Network logs (HAR)

---

## 10. CI/CD Integration

### GitHub Actions Workflow (`.github/workflows/qa.yml`)
```yaml
on: [pull_request]
jobs:
  visual-regression:
    runs-on: ubuntu-latest
    steps:
      - checkout
      - setup-node
      - install-deps
      - build
      - start-dev-server
      - run-playwright-visual
      - upload-artifacts
  
  accessibility:
    runs-on: ubuntu-latest
    steps:
      - checkout
      - setup-node
      - install-deps
      - build
      - start-dev-server
      - run-playwright-a11y
      - upload-artifacts
  
  performance:
    runs-on: ubuntu-latest
    steps:
      - checkout
      - setup-node
      - install-deps
      - build
      - start-dev-server
      - run-lighthouse-ci
      - upload-artifacts
  
  e2e:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - checkout
      - setup-node
      - install-deps
      - build
      - start-dev-server
      - run-playwright-e2e
      - upload-artifacts
```

---

## 11. Maintenance

### Baseline Updates
- Only update on approved design changes (design review PR)
- Tag commit with `baseline-update` label
- Review diff before accepting

### Flaky Test Management
- Quarantine flaky tests (max 2 retries)
- Create GitHub issue for root cause
- Fix within 1 sprint

### Test Coverage Tracking
- Target: 100% critical flows covered
- Target: All components have visual baseline
- Target: All pages have a11y audit

---

*Document Version: 1.0*
*Last Updated: 2026-12-04*
*Author: Perfume QA Agent*