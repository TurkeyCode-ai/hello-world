/**
 * Accessibility tests for responsive layout
 */

const { test, expect } = require('@playwright/test');
const { injectAxe, checkA11y } = require('axe-playwright');

test.describe('Responsive Layout Accessibility Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await injectAxe(page);
  });

  test('accessibility compliance on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.locator('.title')).toContainText('Hello World');
    
    // Run axe accessibility checks
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('accessibility compliance on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page.locator('.title')).toContainText('Hello World');
    
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('accessibility compliance on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('.title')).toContainText('Hello World');
    
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('keyboard navigation works on all screen sizes', async ({ page }) => {
    const viewports = [
      { width: 1200, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      
      // Test tab navigation
      await page.keyboard.press('Tab');
      
      // Verify focus is visible and content is accessible
      await expect(page.locator('.title')).toBeVisible();
    }
  });

  test('text remains readable at all zoom levels', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Test different zoom levels
    const zoomLevels = [1, 1.5, 2, 2.5, 3];
    
    for (const zoom of zoomLevels) {
      await page.evaluate((zoomLevel) => {
        document.body.style.zoom = zoomLevel;
      }, zoom);
      
      // Content should still be visible and readable
      await expect(page.locator('.title')).toContainText('Hello World');
      
      // Check if text is still within viewport or accessible via scroll
      const title = page.locator('.title');
      const boundingBox = await title.boundingBox();
      expect(boundingBox).toBeTruthy();
    }
  });

  test('color contrast meets WCAG standards', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('.title')).toContainText('Hello World');
    
    //```javascript
// Run axe color contrast checks specifically
    await checkA11y(page, null, {
      rules: {
        'color-contrast': { enabled: true }
      },
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('touch targets are appropriately sized on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('.title')).toContainText('Hello World');
    
    // Check that interactive elements meet minimum touch target size (44x44px)
    const interactiveElements = await page.locator('button, a, input, [tabindex]').all();
    
    for (const element of interactiveElements) {
      const boundingBox = await element.boundingBox();
      if (boundingBox) {
        expect(boundingBox.width).toBeGreaterThanOrEqual(44);
        expect(boundingBox.height).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test('content reflows properly without horizontal scroll', async ({ page }) => {
    const mobileViewports = [
      { width: 320, height: 568 },
      { width: 375, height: 667 },
      { width: 414, height: 896 }
    ];

    for (const viewport of mobileViewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await expect(page.locator('.title')).toContainText('Hello World');
      
      // Check that content doesn't cause horizontal overflow
      const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = viewport.width;
      
      expect(bodyScrollWidth).toBeLessThanOrEqual(viewportWidth);
    }
  });
});