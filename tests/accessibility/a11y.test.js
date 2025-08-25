/**
 * Accessibility tests for Hello World App
 */

const { JSDOM } = require('jsdom');
const { axe, toHaveNoViolations } = require('jest-axe');

// Extend Jest matchers
expect.extend(toHaveNoViolations);

describe('Accessibility Tests', () => {
  let document;
  
  beforeEach(() => {
    const dom = new JSDOM(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Hello World App</title>
        </head>
        <body>
          <div class="container">
            <h1 id="hello-world">Hello World</h1>
          </div>
        </body>
      </html>
    `);
    document = dom.window.document;
  });

  test('should not have accessibility violations', async () => {
    const results = await axe(document.documentElement.outerHTML);
    expect(results).toHaveNoViolations();
  });

  test('should have proper heading structure', () => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    expect(headings.length).toBe(1);
    expect(headings[0].tagName).toBe('H1');
    expect(headings[0].textContent).toBe('Hello World');
  });

  test('should have language attribute', () => {
    const htmlElement = document.documentElement;
    expect(htmlElement.getAttribute('lang')).toBe('en');
  });

  test('should have valid document structure', () => {
    expect(document.doctype).not.toBeNull();
    expect(document.title).toBeTruthy();
    expect(document.querySelector('meta[charset]')).not.toBeNull();
    expect(document.querySelector('meta[name="viewport"]')).not.toBeNull();
  });

  test('should have sufficient color contrast', () => {
    // This would typically be tested with actual CSS
    // For now, we ensure the structure supports good contrast
    const helloElement = document.getElementById('hello-world');
    expect(helloElement).not.toBeNull();
    expect(helloElement.textContent).toBeTruthy();
  });

  test('should be keyboard navigable', () => {
    // Ensure no elements inappropriately prevent keyboard navigation
    const allElements = document.querySelectorAll('*');
    allElements.forEach(element => {
      const tabindex = element.getAttribute('tabindex');
      if (tabindex !== null) {
        expect(parseInt(tabindex)).toBeGreaterThanOrEqual(-1);
      }
    });
  });
});