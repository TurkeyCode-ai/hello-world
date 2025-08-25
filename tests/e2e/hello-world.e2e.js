/**
 * End-to-end tests for Hello World App
 * Using Playwright for browser automation
 */

const { test, expect } = require('@playwright/test');

test.describe('Hello World App E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app (adjust URL based on deployment)
    await page.goto('http://localhost:3000');
  });

  test('should display Hello World message on page load', async ({ page }) => {
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Check if Hello World text is visible
    const helloElement = page.locator('#hello-world');
    await expect(helloElement).toBeVisible();
    await expect(helloElement).toHaveText('Hello World');
  });

  test('should have correct page title', async ({ page }) => {
    await expect(page).toHaveTitle('Hello World App');
  });

  test('should load page within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.waitForLoadState('domcontentloaded');
    const loadTime = Date.now() - startTime;
    
    // Page should load within 5 seconds
    expect(loadTime).toBeLessThan(5000);
  });

  test('should have responsive design', async ({ page }) => {
    // Test desktop view
    await page.setViewportSize({ width: 1200, height: 800 });
    const helloElement = page.locator('#hello-world');
    await expect(helloElement).toBeVisible();
    
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(helloElement).toBeVisible();
    
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(helloElement).toBeVisible();
  });

  test('should have proper semantic HTML structure', async ({ page }) => {
    // Check for main heading
    const heading = page.locator('h1#hello-world');
    await expect(heading).toBeVisible();
    
    // Check for container div
    const container = page.locator('.container');
    await expect(container).toBeVisible();
  });

  test('should handle page refresh correctly', async ({ page }) => {
    // Initial load
    let helloElement = page.locator('#hello-world');
    await expect(helloElement).toHaveText('Hello World');
    
    // Refresh page
    await page.reload();
    
    // Verify content still displays correctly
    helloElement = page.locator('#hello-world');
    await expect(helloElement).toBeVisible();
    await expect(helloElement).toHaveText('Hello World');
  });
});