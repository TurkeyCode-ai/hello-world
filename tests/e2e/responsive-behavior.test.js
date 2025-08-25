/**
 * End-to-end tests for responsive layout behavior
 * Using Playwright for cross-browser testing
 */

const { test, expect } = require('@playwright/test');

test.describe('Responsive Layout E2E Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the Hello World app
    await page.goto('/');
  });

  test('displays Hello World on desktop viewport', async ({ page }) => {
    // Set desktop viewport
    await page.setViewportSize({ width: 1200, height: 800 });
    
    // Check if Hello World is displayed
    await expect(page.locator('.title')).toContainText('Hello World');
    
    // Verify container is centered
    const container = page.locator('.container');
    await expect(container).toBeVisible();
    
    // Take screenshot for visual regression testing
    await page.screenshot({ path: 'tests/screenshots/desktop-layout.png' });
  });

  test('adapts layout for tablet viewport', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // Verify content is still visible and readable
    await expect(page.locator('.title')).toContainText('Hello World');
    await expect(page.locator('.container')).toBeVisible();
    
    // Check that container adapts to smaller width
    const container = page.locator('.container');
    const boundingBox = await container.boundingBox();
    expect(boundingBox.width).toBeLessThanOrEqual(768);
    
    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/tablet-layout.png' });
  });

  test('adapts layout for mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Verify content is still accessible
    await expect(page.locator('.title')).toContainText('Hello World');
    await expect(page.locator('.container')).toBeVisible();
    
    // Verify text is readable (not too small)
    const title = page.locator('.title');
    const fontSize = await title.evaluate(el => 
      window.getComputedStyle(el).getPropertyValue('font-size')
    );
    
    // Font size should be reasonable for mobile (at least 16px equivalent)
    const fontSizeNum = parseFloat(fontSize);
    expect(fontSizeNum).toBeGreaterThanOrEqual(16);
    
    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/mobile-layout.png' });
  });

  test('handles very small screens gracefully', async ({ page }) => {
    // Set very small viewport (small mobile)
    await page.setViewportSize({ width: 320, height: 568 });
    
    // Content should still be visible
    await expect(page.locator('.title')).toContainText('Hello World');
    await expect(page.locator('.container')).toBeVisible();
    
    // No horizontal scrollbar should appear
    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalScroll).toBeFalsy();
    
    // Take screenshot
    await page.screenshot({ path: 'tests/screenshots/small-mobile-layout.png' });
  });

  test('responsive design works when resizing browser window', async ({ page }) => {
    // Start with desktop size
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.locator('.title')).toBeVisible();
    
    // Resize to tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page.locator('.title')).toBeVisible();
    
    // Resize to mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('.title')).toBeVisible();
    
    // Content should remain accessible throughout resize
    await expect(page.locator('.title')).toContainText('Hello World');
  });

  test('touch and click interactions work on all screen sizes', async ({ page }) => {
    const viewports = [
      { width: 1200, height: 800, device: 'desktop' },
      { width: 768, height: 1024, device: 'tablet' },
      { width: 375, height: 667, device: 'mobile' }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      
      // Verify the title is clickable (if it has any interactive functionality)
      const title = page.locator('.title');
      await expect(title).toBeVisible();
      
      // Test that element can be clicked/tapped
      await title.click();
      
      // Verify page doesn't break after interaction
      await expect(page.locator('.container')).toBeVisible();
    }
  });

  test('page loads quickly on all viewport sizes', async ({ page }) => {
    const viewports = [1200, 768, 375, 320];
    
    for (const width of viewports) {
      await page.setViewportSize({ width: width, height: 800 });
      
      const startTime = Date.now();
      await page.reload();
      await expect(page.locator('.title')).toBeVisible();
      const loadTime = Date.now() - startTime;
      
      // Page should load within reasonable time (3 seconds)
      expect(loadTime).toBeLessThan(3000);
    }
  });

  test('no layout shift occurs during page load', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Measure initial position
    const initialPosition = await page.locator('.title').boundingBox();
    
    // Wait a moment for any potential layout shifts
    await page.waitForTimeout(1000);
    
    // Measure final position
    const finalPosition = await page.locator('.title').boundingBox();
    
    // Positions should be the same (no layout shift)
    expect(Math.abs(initialPosition.y - finalPosition.y)).toBeLessThan(5);
    expect(Math.abs(initialPosition.x - finalPosition.x)).toBeLessThan(5);
  });
});