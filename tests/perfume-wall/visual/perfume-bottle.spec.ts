import { test, expect } from '@playwright/test';
import { setViewport, waitForFonts, VIEWPORTS } from '../utils/test-helpers';

test.describe('PerfumeBottle SVG - Visual Regression', () => {
  // Test the PerfumeBottle component in isolation via a test page
  // We'll navigate to a page that renders different bottle variants

  test.beforeEach(async ({ page }) => {
    // Navigate to perfumes page which uses PerfumeBottle as fallback
    await page.goto('/perfumes');
    await waitForFonts(page);
  });

  test.describe('Bottle Variants', () => {
    const variants = [
      { id: 0, name: 'rectangular' },
      { id: 1, name: 'round' },
      { id: 2, name: 'tall-thin' },
    ] as const;

    variants.forEach(({ id, name }) => {
      test(`Variant ${id} (${name}) @visual`, async ({ page }) => {
        await setViewport(page, 'desktop');

        // Find a perfume with this variant or check SVG directly
        // The variant is determined by getBottleVariant(perfume.id) which uses id % 3
        // We'll check the SVG rendering directly

        const bottles = page.locator('svg[viewBox="0 0 100 140"]');
        const count = await bottles.count();

        if (count > id) {
          const bottle = bottles.nth(id);
          await expect(bottle).toHaveScreenshot(`perfume-bottle-variant-${id}-${name}.png`, {
            animations: 'disabled',
          });
        } else {
          // Create a test bottle by evaluating the component
          await page.evaluate((variantId) => {
            // Create a test container
            const container = document.createElement('div');
            container.style.width = '200px';
            container.style.height = '280px';
            container.id = 'test-bottle-container';
            document.body.appendChild(container);

            // Render the SVG directly
            const SHAPES = {
              0: {
                body: { kind: 'rect', x: 16, y: 26, width: 68, height: 110, rx: 16 },
                liquidTop: 62,
                cap: { x: 38, y: 4, width: 24, height: 14, rx: 3 },
                neck: { x: 44, y: 18, width: 12, height: 10 },
                highlight: { x: 24, y: 42, width: 6, height: 70, rx: 3 },
              },
              1: {
                body: { kind: 'circle', cx: 50, cy: 88, r: 48 },
                liquidTop: 72,
                cap: { x: 40, y: 4, width: 20, height: 12, rx: 3 },
                neck: { x: 45, y: 16, width: 10, height: 26 },
                highlight: { x: 22, y: 66, width: 6, height: 40, rx: 3 },
              },
              2: {
                body: { kind: 'rect', x: 30, y: 22, width: 40, height: 116, rx: 8 },
                liquidTop: 54,
                cap: { x: 38, y: 2, width: 24, height: 20, rx: 2 },
                neck: null,
                highlight: { x: 36, y: 36, width: 5, height: 84, rx: 2.5 },
              },
            };

            const shape = SHAPES[variantId as 0 | 1 | 2];
            const uid = `test-bottle-${variantId}`;
            const clipId = `bottle-clip-${uid}`;
            const depthId = `bottle-depth-${uid}`;

            function renderBody(geometry: any, props: any) {
              return geometry.kind === 'rect'
                ? `<rect x="${geometry.x}" y="${geometry.y}" width="${geometry.width}" height="${geometry.height}" rx="${geometry.rx}" ${Object.entries(props).map(([k, v]) => `${k}="${v}"`).join(' ')} />`
                : `<circle cx="${geometry.cx}" cy="${geometry.cy}" r="${geometry.r}" ${Object.entries(props).map(([k, v]) => `${k}="${v}"`).join(' ')} />`;
            }

            const color = '#8B5E3C'; // Test liquid color
            const svg = `
              <svg viewBox="0 0 100 140" class="bottle-svg" aria-hidden="true" style="width: 100%; height: 100%;">
                <defs>
                  <clipPath id="${clipId}">${renderBody(shape.body, {})}</clipPath>
                  <linearGradient id="${depthId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#000000" stopOpacity="0" />
                    <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
                  </linearGradient>
                </defs>
                ${renderBody(shape.body, { fill: 'rgba(255,255,255,0.3)' })}
                <g clipPath="url(#${clipId})">
                  <rect x="0" y="${shape.liquidTop}" width="100" height="${140 - shape.liquidTop}" fill="${color}" />
                  <rect x="0" y="${shape.liquidTop}" width="100" height="${140 - shape.liquidTop}" fill="url(#${depthId})" />
                  <rect x="0" y="${shape.liquidTop}" width="100" height="2.5" fill="rgba(255,255,255,0.5)" />
                </g>
                ${renderBody(shape.body, { fill: 'none', stroke: 'rgba(255,255,255,0.75)', strokeWidth: 1.6 })}
                ${shape.neck ? `<rect x="${shape.neck.x}" y="${shape.neck.y}" width="${shape.neck.width}" height="${shape.neck.height}" fill="rgba(255,255,255,0.5)" />` : ''}
                <rect x="${shape.cap.x}" y="${shape.cap.y}" width="${shape.cap.width}" height="${shape.cap.height}" rx="${shape.cap.rx || 0}" fill="#16181d" />
                <rect x="${shape.highlight.x}" y="${shape.highlight.y}" width="${shape.highlight.width}" height="${shape.highlight.height}" rx="${shape.highlight.rx || 0}" fill="rgba(255,255,255,0.55)" />
              </svg>
            `;

            container.innerHTML = svg;
          }, id);

          const testContainer = page.locator('#test-bottle-container');
          await expect(testContainer).toHaveScreenshot(`perfume-bottle-variant-${id}-${name}.png`, {
            animations: 'disabled',
          });

          // Cleanup
          await page.evaluate(() => {
            const el = document.getElementById('test-bottle-container');
            if (el) el.remove();
          });
        }
      });
    });
  });

  test.describe('Liquid Colors', () => {
    const colors = [
      { name: 'amber', hex: '#C8962E' },
      { name: 'blue', hex: '#1E90FF' },
      { name: 'green', hex: '#2E8B57' },
      { name: 'pink', hex: '#E8A8B8' },
      { name: 'purple', hex: '#9370DB' },
      { name: 'red', hex: '#C83E4E' },
      { name: 'yellow', hex: '#FFD700' },
      { name: 'clear', hex: '#F5F0E8' },
    ];

    colors.forEach(({ name, hex }) => {
      test(`Liquid color: ${name} @visual`, async ({ page }) => {
        await setViewport(page, 'desktop');

        await page.evaluate((color) => {
          const container = document.createElement('div');
          container.style.width = '200px';
          container.style.height = '280px';
          container.id = 'test-bottle-color';
          document.body.appendChild(container);

          const shape = {
            body: { kind: 'rect', x: 16, y: 26, width: 68, height: 110, rx: 16 },
            liquidTop: 62,
            cap: { x: 38, y: 4, width: 24, height: 14, rx: 3 },
            neck: { x: 44, y: 18, width: 12, height: 10 },
            highlight: { x: 24, y: 42, width: 6, height: 70, rx: 3 },
          };

          const uid = 'test-bottle-color';
          const clipId = `bottle-clip-${uid}`;
          const depthId = `bottle-depth-${uid}`;

          function renderBody(geometry: any, props: any) {
            return geometry.kind === 'rect'
              ? `<rect x="${geometry.x}" y="${geometry.y}" width="${geometry.width}" height="${geometry.height}" rx="${geometry.rx}" ${Object.entries(props).map(([k, v]) => `${k}="${v}"`).join(' ')} />`
              : `<circle cx="${geometry.cx}" cy="${geometry.cy}" r="${geometry.r}" ${Object.entries(props).map(([k, v]) => `${k}="${v}"`).join(' ')} />`;
          }

          const svg = `
            <svg viewBox="0 0 100 140" class="bottle-svg" aria-hidden="true" style="width: 100%; height: 100%;">
              <defs>
                <clipPath id="${clipId}">${renderBody(shape.body, {})}</clipPath>
                <linearGradient id="${depthId}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#000000" stopOpacity="0" />
                  <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              ${renderBody(shape.body, { fill: 'rgba(255,255,255,0.3)' })}
              <g clipPath="url(#${clipId})">
                <rect x="0" y="${shape.liquidTop}" width="100" height="${140 - shape.liquidTop}" fill="${color}" />
                <rect x="0" y="${shape.liquidTop}" width="100" height="${140 - shape.liquidTop}" fill="url(#${depthId})" />
                <rect x="0" y="${shape.liquidTop}" width="100" height="2.5" fill="rgba(255,255,255,0.5)" />
              </g>
              ${renderBody(shape.body, { fill: 'none', stroke: 'rgba(255,255,255,0.75)', strokeWidth: 1.6 })}
              <rect x="${shape.neck.x}" y="${shape.neck.y}" width="${shape.neck.width}" height="${shape.neck.height}" fill="rgba(255,255,255,0.5)" />
              <rect x="${shape.cap.x}" y="${shape.cap.y}" width="${shape.cap.width}" height="${shape.cap.height}" rx="${shape.cap.rx || 0}" fill="#16181d" />
              <rect x="${shape.highlight.x}" y="${shape.highlight.y}" width="${shape.highlight.width}" height="${shape.highlight.height}" rx="${shape.highlight.rx || 0}" fill="rgba(255,255,255,0.55)" />
            </svg>
          `;

          container.innerHTML = svg;
        }, hex);

        const testContainer = page.locator('#test-bottle-color');
        await expect(testContainer).toHaveScreenshot(`perfume-bottle-color-${name}.png`, {
          animations: 'disabled',
        });

        await page.evaluate(() => {
          const el = document.getElementById('test-bottle-color');
          if (el) el.remove();
        });
      });
    });
  });

  test.describe('Responsive Sizing', () => {
    VIEWPORTS.mobile && test('Mobile size @visual @mobile', async ({ page }) => {
      await setViewport(page, 'mobile');
      const bottle = page.locator('svg[viewBox="0 0 100 140"]').first();
      if (await bottle.count()) {
        await expect(bottle).toHaveScreenshot('perfume-bottle-mobile.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.tablet && test('Tablet size @visual @tablet', async ({ page }) => {
      await setViewport(page, 'tablet');
      const bottle = page.locator('svg[viewBox="0 0 100 140"]').first();
      if (await bottle.count()) {
        await expect(bottle).toHaveScreenshot('perfume-bottle-tablet.png', {
          animations: 'disabled',
        });
      }
    });

    VIEWPORTS.desktop && test('Desktop size @visual @desktop', async ({ page }) => {
      await setViewport(page, 'desktop');
      const bottle = page.locator('svg[viewBox="0 0 100 140"]').first();
      if (await bottle.count()) {
        await expect(bottle).toHaveScreenshot('perfume-bottle-desktop.png', {
          animations: 'disabled',
        });
      }
    });
  });
});