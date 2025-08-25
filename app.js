// Hello World App - Frontend Logic
class HelloWorldApp {
    constructor() {
        this.greetingElement = document.getElementById('greeting');
        this.refreshButton = document.getElementById('refreshBtn');
        this.apiBaseUrl = 'http://localhost:3000/api'; // Will be configured based on backend
        
        this.init();
    }
    
    init() {
        this.loadGreeting();
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.refreshButton.addEventListener('click', () => {
            this.loadGreeting();
        });
        
        // Handle responsive behavior
        window.addEventListener('resize', this.handleResize.bind(this));
    }
    
    async loadGreeting() {
        try {
            this.setLoadingState(true);
            
            // Try to fetch from backend API first
            const response = await this.fetchFromAPI();
            
            if (response && response.message) {
                this.displayGreeting(response.message);
            } else {
                // Fallback to static message if API is not available
                this.displayGreeting('Hello World!');
            }
        } catch (error) {
            console.log('API not available, using fallback message');
            // Fallback to static message
            this.displayGreeting('Hello World!');
        } finally {
            this.setLoadingState(false);
        }
    }
    
    async fetchFromAPI() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/hello`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                // Add timeout
                signal: AbortSignal.timeout(5000)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Failed to fetch from API:', error);
            throw error;
        }
    }
    
    displayGreeting(message) {
        this.greetingElement.textContent = message;
        this.greetingElement.classList.add('fade-in');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            this.greetingElement.classList.remove('fade-in');
        }, 500);
    }
    
    setLoadingState(isLoading) {
        if (isLoading) {
            this.greetingElement.textContent = 'Loading...';
            this.greetingElement.classList.add('loading');
            this.refreshButton.disabled = true;
            this.refreshButton.textContent = 'Loading...';
        } else {
            this.greetingElement.classList.remove('loading');
            this.refreshButton.disabled = false;
            this.refreshButton.textContent = 'Refresh Message';
        }
    }
    
    handleResize() {
        // Handle any responsive behavior that needs JS
        const width = window.innerWidth;
        
        // Adjust button text on very small screens
        if (width < 480) {
            this.refreshButton.textContent = this.refreshButton.disabled ? 'Loading...' : 'Refresh';
        } else {
            this.refreshButton.textContent = this.refreshButton.disabled ? 'Loading...' : 'Refresh Message';
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HelloWorldApp();
});

// Handle offline/online status
window.addEventListener('online', () => {
    console.log('Connection restored');
});

window.addEventListener('offline', () => {
    console.log('Connection lost - using offline mode');
});