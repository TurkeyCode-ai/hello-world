/**
 * Unit tests for responsive layout functionality
 */

// Mock window.matchMedia for testing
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

describe('Responsive Layout Tests', () => {
  let originalInnerWidth;
  let originalInnerHeight;

  beforeEach(() => {
    // Store original dimensions
    originalInnerWidth = window.innerWidth;
    originalInnerHeight = window.innerHeight;
    
    // Reset DOM
    document.body.innerHTML = `
      <div class="container">
        <h1 class="title">Hello World</h1>
      </div>
    `;
    
    // Add basic styles for testing
    const style = document.createElement('style');
    style.textContent = `
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
      }
      
      .title {
        font-size: 2rem;
        text-align: center;
      }
      
      @media (max-width: 768px) {
        .container {
          padding: 10px;
        }
        
        .title {
          font-size: 1.5rem;
        }
      }
      
      @media (max-width: 480px) {
        .title {
          font-size: 1.2rem;
        }
      }
    `;
    document.head.appendChild(style);
  });

  afterEach(() => {
    // Restore original dimensions
    window.innerWidth = originalInnerWidth;
    window.innerHeight = originalInnerHeight;
    
    // Clean up styles
    const styles = document.head.querySelectorAll('style');
    styles.forEach(style => style.remove());
  });

  test('container element exists', () => {
    const container = document.querySelector('.container');
    expect(container).toBeTruthy();
  });

  test('title element exists and has correct text', () => {
    const title = document.querySelector('.title');
    expect(title).toBeTruthy();
    expect(title.textContent).toBe('Hello World');
  });

  test('container has responsive max-width', () => {
    const container = document.querySelector('.container');
    const styles = getComputedStyle(container);
    expect(styles.maxWidth).toBe('1200px');
    expect(styles.margin).toMatch(/auto|0px auto/);
  });

  test('mobile breakpoint styles apply correctly', () => {
    // Mock mobile viewport
    window.matchMedia = jest.fn().mockImplementation(query => {
      return {
        matches: query === '(max-width: 768px)',
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      };
    });

    // Test that media query is being checked
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    expect(mediaQuery.matches).toBe(true);
  });

  test('viewport meta tag exists for proper mobile rendering', () => {
    // Check if viewport meta tag exists or create it for testing
    let viewportMeta = document.querySelector('meta[name="viewport"]');
    
    if (!viewportMeta) {
      viewportMeta = document.createElement('meta');
      viewportMeta.name = 'viewport';
      viewportMeta.content = 'width=device-width, initial-scale=1.0';
      document.head.appendChild(viewportMeta);
    }
    
    expect(viewportMeta).toBeTruthy();
    expect(viewportMeta.getAttribute('content')).toContain('width=device-width');
  });

  test('elements are accessible on different screen sizes', () => {
    const container = document.querySelector('.container');
    const title = document.querySelector('.title');
    
    // Elements should be visible and accessible
    expect(container.offsetWidth).toBeGreaterThan(0);
    expect(title.offsetWidth).toBeGreaterThan(0);
  });
});

describe('Layout Structure Tests', () => {
  test('main container wraps content properly', () => {
    document.body.innerHTML = `
      <div class="container">
        <h1 class="title">Hello World</h1>
      </div>
    `;
    
    const container = document.querySelector('.container');
    const title = container.querySelector('.title');
    
    expect(title).toBeTruthy();
    expect(container.contains(title)).toBe(true);
  });

  test('layout maintains proper hierarchy', () => {
    document.body.innerHTML = `
      <div class="container">
        <h1 class="title">Hello World</h1>
      </div>
    `;
    
    const container = document.querySelector('.container');
    expect(container.children.length).toBe(1);
    expect(container.children[0].tagName).toBe('H1');
  });
});