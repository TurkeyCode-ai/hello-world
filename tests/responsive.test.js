// Responsive Layout Tests for Hello World App

describe('Responsive Layout Tests', () => {
  let page;
  
  beforeAll(async () => {
    // Setup for browser testing if using Puppeteer
    if (typeof browser !== 'undefined') {
      page = await browser.newPage();
    }
  });

  afterAll(async () => {
    if (page) {
      await page.close();
    }
  });

  describe('Viewport Meta Tag', () => {
    test('should have viewport meta tag for mobile responsiveness', () => {
      const html = document.documentElement.innerHTML || '';
      expect(html).toContain('viewport');
      expect(html).toContain('width=device-width');
      expect(html).toContain('initial-scale=1');
    });
  });

  describe('CSS Media Queries', () => {
    test('should have mobile-first CSS media queries', () => {
      const stylesheets = document.styleSheets;
      let hasMediaQueries = false;
      
      for (let i = 0; i < stylesheets.length; i++) {
        try {
          const rules = stylesheets[i].cssRules || stylesheets[i].rules;
          for (let j = 0; j < rules.length; j++) {
            if (rules[j].type === CSSRule.MEDIA_RULE) {
              hasMediaQueries = true;
              break;
            }
          }
        } catch (e) {
          // Cross-origin stylesheets might throw errors
          console.warn('Could not access stylesheet:', e.message);
        }
      }
      
      expect(hasMediaQueries).toBe(true);
    });
  });

  describe('Container Responsiveness', () => {
    test('should have responsive container elements', () => {
      const containers = document.querySelectorAll('.container, main, .content');
      expect(containers.length).toBeGreaterThan(0);
      
      containers.forEach(container => {
        const styles = window.getComputedStyle(container);
        // Check that containers have responsive properties
        expect(['100%', 'auto'].includes(styles.maxWidth) || 
               styles.maxWidth.includes('px') || 
               styles.maxWidth.includes('em') || 
               styles.maxWidth.includes('rem')).toBe(true);
      });
    });
  });

  describe('Text Responsiveness', () => {
    test('should have responsive text sizing', () => {
      const textElements = document.querySelectorAll('h1, h2, h3, p, span');
      
      textElements.forEach(element => {
        const styles = window.getComputedStyle(element);
        const fontSize = styles.fontSize;
        
        // Check that font sizes are reasonable and responsive
        expect(fontSize).toBeDefined();
        expect(parseFloat(fontSize)).toBeGreaterThan(10); // Minimum readable size
        expect(parseFloat(fontSize)).toBeLessThan(100); // Maximum reasonable size
      });
    });
  });
});

// Mobile Responsiveness Tests
describe('Mobile Responsiveness', () => {
  const mobileViewport = { width: 375, height: 667 }; // iPhone SE
  const tabletViewport = { width: 768, height: 1024 }; // iPad
  const desktopViewport = { width: 1920, height: 1080 }; // Desktop

  if (typeof page !== 'undefined') {
    test('should render correctly on mobile viewport', async () => {
      await page.setViewport(mobileViewport);
      await page.goto('http://localhost:3000');
      
      const element = await page.$('body');
      expect(element).toBeTruthy();
      
      // Check for horizontal scrolling
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(mobileViewport.width + 20); // Allow small margin
    });

    test('should render correctly on tablet viewport', async () => {
      await page.setViewport(tabletViewport);
      await page.goto('http://localhost:3000');
      
      const element = await page.$('body');
      expect(element).toBeTruthy();
      
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(tabletViewport.width + 20);
    });

    test('should render correctly on desktop viewport', async () => {
      await page.setViewport(desktopViewport);
      await page.goto('http://localhost:3000');
      
      const element = await page.$('body');
      expect(element).toBeTruthy();
    });
  }
});

// Layout Structure Tests
describe('Layout Structure', () => {
  test('should have proper semantic HTML structure', () => {
    const semanticElements = document.querySelectorAll('main, header, footer, section, article, nav');
    expect(semanticElements.length).toBeGreaterThan(0);
  });

  test('should have accessible content hierarchy', () => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    expect(headings.length).toBeGreaterThan(0);
    
    // Check for proper heading hierarchy (at least one h1)
    const h1Elements = document.querySelectorAll('h1');
    expect(h1Elements.length).toBeGreaterThanOrEqual(1);
  });

  test('should not have horizontal overflow on small screens', () => {
    // Simulate small screen by setting body width
    const originalWidth = document.body.style.width;
    document.body.style.width = '320px';
    
    const scrollWidth = document.body.scrollWidth;
    const clientWidth = document.body.clientWidth;
    
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 10); // Allow small margin
    
    // Restore original width
    document.body.style.width = originalWidth;
  });
});