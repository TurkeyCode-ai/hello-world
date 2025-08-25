/**
 * Performance tests for responsive layout
 */

const { test, expect } = require('@playwright/test');

test.describe('Layout Performance Tests', () => {
  
  test('page load performance on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1200, height: 800 });
    
    // Start performance monitoring
    const startTime = Date.now();
    
    await page.goto('/');
    await expect(page.locator('.title')).toContainText('Hello World');
    
    const loadTime = Date.now() - startTime;
    
    // Page should load quickly (under 1 second for simple Hello World)
    expect(loadTime).toBeLessThan(1000);
  });

  test('page load performance on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    const startTime = Date.now();
    
    await page.goto('/');
    await expect(page.locator('.title')).toContainText('Hello World');
    
    const loadTime = Date.now() - startTime;
    
    // Mobile should also load quickly
    expect(loadTime).toBeLessThan(1500);
  });

  test('layout reflow performance during resize', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 1200, height: 800 });
    
    // Wait for initial load
    await expect(page.locator('.title')).toContainText('Hello World');
    
    const startTime = Date.now();
    
    // Resize multiple times to test reflow performance
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.setViewportSize({ width: 375, height: 667 });
    await page.setViewportSize({ width: 320, height: 568 });
    
    // Verify content is still visible after resizes
    await expect(page.locator('.title')).toContainText('Hello World');
    
    const resizeTime = Date.now() - startTime;
    
    // Resizes should be smooth and quick
    expect(resizeTime).toBeLessThan(500);
  });

  test('memory usage stays reasonable', async ({ page }) => {
    await page.goto('/');
    
    // Test on different viewport sizes
    const viewports = [
      { width: 1200, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
      { width: 320, height: 568 }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await expect(page.locator('.title')).toContainText('Hello World');
      
      // Force garbage collection and check memory
      const metrics = await page.evaluate(() => {
        if (window.performance && window.performance.memory) {
          return {
            usedJSHeapSize: window.performance.memory.usedJSHeapSize,
            totalJSHeapSize: window.performance.memory.totalJSHeapSize
          };
        }
        return null;
      });
      
      if (metrics) {
        // Memory usage should be reasonable for a simple Hello World app
        expect(metrics.usedJSHeapSize).toBeLessThan(10 * 1024 * 1024); // Less than 10MB
      }
    }
  });

  test('CSS render performance', async ({ page }) => {
    await page.goto('/');
    
    // Measure CSS parsing and rendering time
    const perfMetrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0];
      return {
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.navigationStart,
        loadComplete: navigation.loadEventEnd - navigation.navigationStart,
        firstPaint: performance.getEntriesByType('paint')[0]?.startTime || 0
      };
    });
    
    // CSS should parse and render quickly
    expect(perfMetrics.domContentLoaded).toBeLessThan(500);
    expect(perfMetrics.loadComplete).toBeLessThan(1000);
    
    if (perfMetrics.firstPaint > 0) {
      expect(perfMetrics.firstPaint).toBeLessThan(300);
    }
  });
});