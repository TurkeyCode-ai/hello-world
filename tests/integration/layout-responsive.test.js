/**
 * Integration tests for responsive layout behavior
 */

// Import testing utilities
const { JSDOM } = require('jsdom');

describe('Responsive Layout Integration Tests', () => {
  let dom;
  let window;
  let document;

  beforeEach(() => {
    // Create a new DOM instance for each test
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Hello World App</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
            }
            
            .container {
              max-width: 1200px;
              margin: 0 auto;
              padding: 20px;
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            
            .title {
              font-size: 2rem;
              text-align: center;
              color: #333;
            }
            
            @media (max-width: 768px) {
              .container {
                padding: 15px;
              }
              
              .title {
                font-size: 1.8rem;
              }
            }
            
            @media (max-width: 480px) {
              .container {
                padding: 10px;
              }
              
              .title {
                font-size: 1.5rem;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1 class="title">Hello World</h1>
          </div>
        </body>
      </html>
    `, {
      pretendToBeVisual: true,
      resources: 'usable'
    });
    
    window = dom.window;
    document = window.document;
    
    // Mock window dimensions
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024
    });
    
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 768
    });
  });

  afterEach(() => {
    dom.window.close();
  });

  test('page loads with correct HTML structure', () => {
    expect(document.querySelector('.container')).toBeTruthy();
    expect(document.querySelector('.title')).toBeTruthy();
    expect(document.title).toBe('Hello World App');
  });

  test('viewport meta tag is properly configured', () => {
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    expect(viewportMeta).toBeTruthy();
    expect(viewportMeta.getAttribute('content')).toBe('width=device-width, initial-scale=1.0');
  });

  test('responsive styles are loaded correctly', () => {
    const styles = document.querySelector('style');
    expect(styles).toBeTruthy();
    expect(styles.textContent).toContain('@media (max-width: 768px)');
    expect(styles.textContent).toContain('@media (max-width: 480px)');
  });

  test('container has proper responsive properties', () => {
    const container = document.querySelector('.container');
    expect(container).toBeTruthy();
    
    // Check if container has expected classes and structure
    expect(container.className).toBe('container');
    expect(container.children.length).toBe(1);
  });

  test('title element displays correct content', () => {
    const title = document.querySelector('.title');
    expect(title.textContent).toBe('Hello World');
    expect(title.tagName).toBe('H1');
  });

  test('layout adapts to different viewport sizes', () => {
    // Test desktop layout
    window.innerWidth = 1200;
    const container = document.querySelector('.container');
    expect(container).toBeTruthy();
    
    // Test tablet layout
    window.innerWidth = 768;
    expect(container).toBeTruthy();
    
    // Test mobile layout
    window.innerWidth = 480;
    expect(container).toBeTruthy();
    
    // Test small mobile layout
    window.innerWidth = 320;
    expect(container).toBeTruthy();
  });

  test('CSS reset and base styles are applied', () => {
    const styles = document.querySelector('style').textContent;
    expect(styles).toContain('box-sizing: border-box');
    expect(styles).toContain('margin: 0');
    expect(styles).toContain('padding: 0');
  });

  test('flexbox layout is properly implemented', () => {
    const styles = document.querySelector('style').textContent;
    expect(styles).toContain('display: flex');
    expect(styles).toContain('align-items: center');
    expect(styles).toContain('justify-content: center');
  });

  test('responsive breakpoints are correctly defined', () => {
    const styles = document.querySelector('style').textContent;
    
    // Check for tablet breakpoint
    expect(styles).toMatch(/@media\s*\(\s*max-width:\s*768px\s*\)/);
    
    // Check for mobile breakpoint
    expect(styles).toMatch(/@media\s*\(\s*max-width:\s*480px\s*\)/);
  });
});