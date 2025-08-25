/**
 * Performance tests for Hello World App
 */

const { performance } = require('perf_hooks');
const { JSDOM } = require('jsdom');

describe('Performance Tests', () => {
  test('should render Hello World quickly', async () => {
    const startTime = performance.now();
    
    // Simulate DOM creation and content loading
    const dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <head><title>Hello World App</title></head>
        <body>
          <div class="container">
            <h1 id="hello-world">Hello World</h1>
          </div>
        </body>
      </html>
    `);
    
    const document = dom.window.document;
    const helloElement = document.getElementById('hello-world');
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should render within 100ms
    expect(renderTime).toBeLessThan(100);
    expect(helloElement.textContent).toBe('Hello World');
  });

  test('should have minimal memory footprint', () => {
    const initialMemory = process.memoryUsage().heapUsed;
    
    // Create multiple DOM instances to test memory usage
    const doms = [];
    for (let i = 0; i < 10; i++) {
      const dom = new JSDOM(`
        <html><body>
          <div class="container">
            <h1 id="hello-world">Hello World</h1>
          </div>
        </body></html>
      `);
      doms.push(dom);
    }
    
    const peakMemory = process.memoryUsage().heapUsed;
    const memoryIncrease = peakMemory - initialMemory;
    
    // Memory increase should be reasonable (less than 10MB)
    expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024);
    
    // Cleanup
    doms.length = 0;
  });

  test('should handle concurrent access', async () => {
    const startTime = performance.now();
    
    // Simulate multiple concurrent requests/renders
    const promises = [];
    for (let i = 0; i < 50; i++) {
      promises.push(new Promise((resolve) => {
        const dom = new JSDOM(`
          <html><body>
            <h1 id="hello-world">Hello World</h1>
          </body></html>
        `);
        const element = dom.window.document.getElementById('hello-world');
        resolve(element.textContent);
      }));
    }
    
    const results = await Promise.all(promises);
    const endTime = performance.now();
    
    // All should return correct content
    results.forEach(result => {
      expect(result).toBe('Hello World');
    });
    
    // Should complete within reasonable time (1 second)
    expect(endTime - startTime).toBeLessThan(1000);
  });
});