// Simple frontend application for Hello World display
class HelloWorldApp {
    constructor() {
        this.messageElement = document.getElementById('hello-message');
        this.init();
    }

    async init() {
        try {
            // Try to fetch from backend API if available
            await this.fetchHelloMessage();
        } catch (error) {
            console.log('Backend not available, using fallback message');
            this.displayFallbackMessage();
        }
    }

    async fetchHelloMessage() {
        try {
            const response = await fetch('/api/hello');
            if (response.ok) {
                const data = await response.json();
                this.displayMessage(data.message || 'Hello World');
            } else {
                throw new Error('API response not ok');
            }
        } catch (error) {
            throw error;
        }
    }

    displayFallbackMessage() {
        this.displayMessage('Hello World');
    }

    displayMessage(message) {
        // Add a small delay for smooth animation
        setTimeout(() => {
            this.messageElement.textContent = message;
        }, 300);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HelloWorldApp();
});