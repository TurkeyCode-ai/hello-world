// Test Setup and Configuration for Responsive Layout Tests

// Global test configuration
global.testConfig = {
  timeout: 30000,
  retries: 2,
  baseUrl: process.env.TEST_URL || 'http://localhost:3000',
  screenshots: {
    enabled: process.env.VISUAL_TESTS === 'true',
    path: 'tests/screenshots/'
  },
  performance: {
    budgets: {
      loadTime: 5000, // 5 seconds
      renderTime: 100, // 100ms
      memoryUsage: 10 * 1024 * 1024 // 10MB
    }
  }
};

// Browser setup for Puppeteer (if available)
if (typeof jest !== 'undefined') {
  jest.setTimeout(30000);
  
  // Global setup
  beforeAll(async () => {
    if (typeof puppeteer !== 'undefined') {
      global.browser = await puppeteer.launch({
        headless: process.env.HEADLESS !== 'false',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor'
        ]
      });
    }
  });
  
  afterAll(async () => {
    if (global.browser) {
      await global.browser.close();
    }
  });
}

// Helper functions for responsive testing
global.testHelpers = {
  // Check if element is responsive
  isResponsive: (element) => {
    const styles = window.getComputedStyle(element);
    const hasFlexibleWidth = ['100%', 'auto'].includes(styles.width) || 
                            styles.width.includes('vw') || 
                            styles.maxWidth === '100%';
    const hasMediaQueries = element.matches('@media');
    return hasFlexibleWidth;
  },
  
  // Get viewport information
  getViewportInfo: () => {
    return {
      width: window.innerWidth || document.documentElement.clientWidth,
      height: window.innerHeight || document.documentElement.clientHeight,
      devicePixelRatio: window.devicePixelRatio || 1
    };
  },
  
  // Check for horizontal overflow
  hasHorizontalOverflow: () => {
    return document.body.scrollWidth > document.body.clientWidth;
  },
  
  // Wait for element to be responsive
  waitForResponsiveLoad: async (selector, timeout = 5000) => {
    return new Promise((resolve, reject) => {
      const startTime = Date.now();
      const checkElement = () => {
        const element = document.querySelector(selector);
        if (element && testHelpers.isResponsive(element)) {
          resolve(element);
        } else if (Date.now() - startTime > timeout) {
          reject(new Error(`Element ${selector} not responsive within ${timeout}ms`));
        } else {
          setTimeout(checkElement, 100);
        }
      };
      checkElement();
    });
  },
  
  // Simulate viewport resize
  simulateResize: (width, height) => {
    // For JSDOM environment
    if (typeof window !== 'undefined') {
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
      
      // Trigger resize event
      const resizeEvent = new Event('resize');
      window.dispatchEvent(resizeEvent);
    }
  },
  
  // Check CSS media query support
  checkMediaQuerySupport: (query) => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia(query).matches;
    }
    return false;
  }
};

// Mock DOM for Node.js environment
if (typeof document === 'undefined') {
  const { JSDOM } = require('jsdom');
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
    url: 'http://localhost:3000',
    pretendToBeVisual: true,
    resources: 'usable'
  });
  
  global.window = dom.window;
  global.document = dom.window.document;
  global.navigator = dom.window.navigator;
  global.HTMLElement = dom.window.HTMLElement;
  global.CSSRule = dom.window.CSSRule;
  global.Event = dom.window.Event;
}

// CSS Media Query Mocks
global.mockMediaQueries = {
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  retina: '(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)'
};

// Test data for different screen sizes
global.testViewports = {
  mobile: {
    small: { width: 320, height: 568 }, // iPhone 5
    medium: { width: 375, height: 667 }, // iPhone SE
    large: { width: 414, height: 896 } // iPhone XR
  },
  tablet: {
    portrait: { width: 768, height: 1024 }, // iPad
    landscape: { width: 1024, height: 768 }
  },
  desktop: {
    small: { width: 1366, height: 768 },
    large: { width: 1920, height: 1080 }
  }
};

// Console setup for test output
if (process.env.NODE_ENV === 'test') {
  console.log('✅ Responsive layout test environment configured');
  console.log(`📱 Testing viewports: ${Object.keys(global.testViewports).join(', ')}`);
  console.log(`🌐 Base URL: ${global.testConfig.baseUrl}`);
}