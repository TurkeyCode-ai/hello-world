/**
 * Visual regression tests for responsive layout
 */

const { test, expect } = require('@playwright/test');

test.describe('Visual Regression Tests', () => {
  
  test('visual comparison - desktop layout', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 1200, height: 800 });
    
    // Wait for content to be fully loaded
    await expect(page.locator('.title')).toContainText('Hello World');
    
    // Take full page screenshot
    await expect(page).toHaveScreenshot('desktop-full-page.png');
    
    // Take container screenshot
    await expect(page.locator('.container')).toHaveScreenshot('desktop-container.png');
  });

  test('visual comparison - tablet layout', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 768, height: 1024 });
    
    await expect(page.locator('.title')).toContainText('Hello World');
    
    await expect(page).toHaveScreenshot('tablet-full-page.png');
    await expect(page.locator('.container')).toHaveScreenshot('tablet-container.png');
  });

  test('visual comparison - mobile layout', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 375, height: 667 });
    
    await expect(page.locator('.title')).toContainText('Hello World');
    
    await expect(page).toHaveScreenshot('mobile-full-page.png');
    await expect(page.locator('.container')).toHaveScreenshot('mobile-container.png');
  });

  test('visual comparison - small mobile layout', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 320, height: 568 });
    
    await expect(page.locator('.title')).toContainText('Hello World');
    
    await expect(page).toHaveScreenshot('small-mobile-full-page.png');
    await expect(page.locator('.container')).toHaveScreenshot('small-mobile-container.png');
  });

  test('visual comparison - typography scaling', async ({ page }) => {
    await page.goto('/');
    
    const viewports = [
      { width: 1200, height: 800, name: 'desktop' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 375, height: 667, name: 'mobile' },
      { width: 320, height: 568, name: 'small-mobile' }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await expect(page.locator('.title')).toContainText('Hello World');
      
      // Screenshot just the title element to compare typography scaling
      await expect(page.locator('.title')).toHaveScreenshot(`typography-${viewport.name}.png`);
    }
  });
});