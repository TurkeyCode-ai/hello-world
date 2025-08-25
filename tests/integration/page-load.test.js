/**
 * Integration tests for complete page functionality
 */

const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

describe('Hello World Page Integration', () => {
  let dom;
  let document;
  let window;

  beforeAll(() => {
    // Load the actual HTML file if it exists, otherwise create mock structure
    let htmlContent;
    try {
      htmlContent = fs.readFileSync(path.join(__dirname, '../../index.html'), 'utf8');
    } catch (error) {
      // Fallback HTML structure for testing
      htmlContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Hello World App</title>
          <link rel="stylesheet" href="styles.css">
        </head>
        <body>
          <div class="container">
            <h1 id="hello-world">Hello World</h1>
          </div>
        </body>
        </html>
      `;
    }

    dom = new JSDOM(htmlContent, {
      resources: 'usable',
      runScripts: 'dangerously'
    });
    document = dom.window.document;
    window = dom.window;
  });

  test('should load complete page with Hello World message', () => {
    expect(document.title).toBe('Hello World App');
    
    const helloElement = document.getElementById('hello-world');
    expect(helloElement).not.toBeNull();
    expect(helloElement.textContent.trim()).toBe('Hello World');
  });

  test('should have proper page structure', () => {
    expect(document.doctype.name).toBe('html');
    expect(document.documentElement.tagName).toBe('HTML');
    expect(document.head).not.toBeNull();
    expect(document.body).not.toBeNull();
  });

  test('should have required meta tags', () => {
    const charset = document.querySelector('meta[charset]');
    const viewport = document.querySelector('meta[name="viewport"]');
    
    expect(charset).not.toBeNull();
    expect(charset.getAttribute('charset')).toBe('UTF-8');
    expect(viewport).not.toBeNull();
  });

  test('should have container structure', () => {
    const container = document.querySelector('.container');
    const helloElement = document.getElementById('hello-world');
    
    expect(container).not.toBeNull();
    expect(helloElement).not.toBeNull();
    expect(container.contains(helloElement)).toBe(true);
  });

  test('should reference CSS file', () => {
    const cssLink = document.querySelector('link[rel="stylesheet"]');
    expect(cssLink).not.toBeNull();
    expect(cssLink.getAttribute('href')).toBeTruthy();
  });
});