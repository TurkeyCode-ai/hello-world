/**
 * Test Setup File
 * Global test configuration and mocks for accessibility testing
 */

// Import required testing utilities
require('@testing-library/jest-dom');

// Mock browser APIs that may not be available in jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock getComputedStyle
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    display: 'block',
    visibility: 'visible',
    opacity: '1',
    fontSize: '16px',
    color: 'rgb(0, 0, 0)',
    backgroundColor: 'rgb(255, 255, 255)'
  })
});

// Mock navigator properties
Object.defineProperty(navigator, 'userAgent', {
  value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
  configurable: true
});

Object.defineProperty(navigator, 'language', {
  value: 'en-US',
  configurable: true
});

// Mock console methods for testing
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

// Global test utilities
global.testUtils = {
  // Helper to create accessible elements
  createAccessibleElement: (tagName, attributes = {}) => {
    const element = document.createElement(tagName);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    return element;
  },
  
  // Helper to simulate keyboard events
  simulateKeyPress: (element, key, options = {}) => {
    const event = new KeyboardEvent('keydown', {
      key,
      code: key,
      ...options
    });
    element.dispatchEvent(event);
    return event;
  },
  
  // Helper to check ARIA attributes
  checkAriaAttributes: (element, expectedAttributes) => {
    Object.entries(expectedAttributes).forEach(([attr, value]) => {
      expect(element.getAttribute(attr)).toBe(value);
    });
  }
};

// Set up DOM
beforeEach(() => {
  document.body.innerHTML = '';
  document.head.innerHTML = '';
});

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks();
});