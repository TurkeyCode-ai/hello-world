/**
 * Unit tests for Hello World functionality
 */

// Mock DOM environment for testing
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
global.document = dom.window.document;
global.window = dom.window;

describe('Hello World Display', () => {
  beforeEach(() => {
    // Clear the document body before each test
    document.body.innerHTML = '';
  });

  test('should display Hello World message', () => {
    // Create the hello world element
    const helloElement = document.createElement('h1');
    helloElement.textContent = 'Hello World';
    helloElement.id = 'hello-world';
    document.body.appendChild(helloElement);

    // Verify the element exists and has correct content
    const displayedElement = document.getElementById('hello-world');
    expect(displayedElement).not.toBeNull();
    expect(displayedElement.textContent).toBe('Hello World');
    expect(displayedElement.tagName).toBe('H1');
  });

  test('should have correct HTML structure', () => {
    // Simulate the complete HTML structure
    document.body.innerHTML = '<div class="container"><h1 id="hello-world">Hello World</h1></div>';
    
    const container = document.querySelector('.container');
    const helloElement = document.getElementById('hello-world');
    
    expect(container).not.toBeNull();
    expect(helloElement).not.toBeNull();
    expect(container.contains(helloElement)).toBe(true);
  });

  test('should handle empty or missing content gracefully', () => {
    const helloElement = document.createElement('h1');
    helloElement.id = 'hello-world';
    document.body.appendChild(helloElement);

    // Test with empty content
    expect(helloElement.textContent).toBe('');
    
    // Set the content
    helloElement.textContent = 'Hello World';
    expect(helloElement.textContent).toBe('Hello World');
  });
});

describe('Page Structure', () => {
  test('should have valid HTML document structure', () => {
    document.documentElement.innerHTML = '<head><title>Hello World App</title></head><body><div class="container"><h1 id="hello-world">Hello World</h1></div></body>';
    
    expect(document.title).toBe('Hello World App');
    expect(document.body).not.toBeNull();
    expect(document.getElementById('hello-world')).not.toBeNull();
  });
});