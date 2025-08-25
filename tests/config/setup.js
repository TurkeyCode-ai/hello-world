/**
 * Global test setup configuration
 */

// Import testing utilities
require('@testing-library/jest-dom');

// Global test timeout
jest.setTimeout(30000);

// Console error handling
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is deprecated')
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Global DOM cleanup
afterEach(() => {
  // Clean up DOM after each test
  if (document.body) {
    document.body.innerHTML = '';
  }
});

// Global test utilities
global.testUtils = {
  createHelloWorldHTML: () => {
    return `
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
  },
  
  waitFor: (ms) => new Promise(resolve => setTimeout(resolve, ms)),
  
  mockViewport: (width, height) => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    });
    window.dispatchEvent(new Event('resize'));
  }
};