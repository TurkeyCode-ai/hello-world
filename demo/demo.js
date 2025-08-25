// Hello World Demo JavaScript
class HelloWorldDemo {
    constructor() {
        this.clickCount = 0;
        this.messageChangeCount = 0;
        this.startTime = Date.now();
        this.currentTheme = 'light';
        this.messages = [
            'Hello World!',
            '¡Hola Mundo!',
            'Bonjour le Monde!',
            'Hallo Welt!',
            'Ciao Mondo!',
            'こんにちは世界！',
            '你好世界！',
            'Привет мир!',
            'مرحبا بالعالم!',
            'नमस्ते दुनिया!'
        ];
        this.currentMessageIndex = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startTimer();
        this.loadThemePreference();
        this.showWelcomeMessage();
    }

    setupEventListeners() {
        // Change Message Button
        document.getElementById('changeMessage').addEventListener('click', () => {
            this.changeMessage();
            this.incrementClick();
        });

        // Animate Text Button
        document.getElementById('animateText').addEventListener('click', () => {
            this.animateText();
            this.incrementClick();
        });

        // Theme Toggle Button
        document.getElementById('changeTheme').addEventListener('click', () => {
            this.toggleTheme();
            this.incrementClick();
        });

        // Add click tracking to hello message
        document.getElementById('hello-message').addEventListener('click', () => {
            this.animateText();
            this.incrementClick();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                this.changeMessage();
                this.incrementClick();
            } else if (e.key === 't' || e.key === 'T') {
                this.toggleTheme();
                this.incrementClick();
            } else if (e.key === 'a' || e.key === 'A') {
                this.animateText();
                this.incrementClick();
            }
        });
    }

    changeMessage() {
        this.currentMessageIndex = (this.currentMessageIndex + 1) % this.messages.length;
        const messageElement = document.getElementById('hello-message');
        
        // Add fade out effect
        messageElement.style.opacity = '0';
        messageElement.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            messageElement.textContent = this.messages[this.currentMessageIndex];
            messageElement.style.opacity = '1';
            messageElement.style.transform = 'translateY(0)';
            this.messageChangeCount++;
            this.updateStats();
        }, 200);
    }

    animateText() {
        const messageElement = document.getElementById('hello-message');
        const animations = ['animate-bounce', 'animate-pulse'];
        const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
        
        messageElement.classList.add(randomAnimation);
        
        setTimeout(() => {
            messageElement.classList.remove(randomAnimation);
        }, 1000);

        // Add color animation
        const colors = ['#4f46e5', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        messageElement.style.color = randomColor;
        setTimeout(() => {
            messageElement.style.color = 'var(--primary-color)';
        }, 1500);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        // Save theme preference
        localStorage.setItem('helloWorldTheme', this.currentTheme);
        
        // Update button text
        const themeButton = document.getElementById('changeTheme');
        themeButton.textContent = this.currentTheme === 'light' ? 'Dark Mode' : 'Light Mode';
        
        // Add visual feedback
        document.body.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    }

    loadThemePreference() {
        const savedTheme = localStorage.getItem('helloWorldTheme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
            document.documentElement.setAttribute('data-theme', this.currentTheme);
        }
        
        // Update button text
        const themeButton = document.getElementById('changeTheme');
        themeButton.textContent = this.currentTheme === 'light' ? 'Dark Mode' : 'Light Mode';
    }

    incrementClick() {
        this.clickCount++;
        this.updateStats();
        
        // Add click effect to buttons
        const buttons = document.querySelectorAll('.demo-btn');
        buttons.forEach(button => {
            if (button === event.target) {
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 150);
            }
        });
    }

    updateStats() {
        document.getElementById('clickCounter').textContent = this.clickCount;
        document.getElementById('messageChanges').textContent = this.messageChangeCount;
    }

    startTimer() {
        setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            document.getElementById('timeOnPage').textContent = `${elapsed}s`;
        }, 1000);
    }

    showWelcomeMessage() {
        // Show a subtle welcome notification
        setTimeout(() => {
            this.showNotification('👋 Welcome to the Hello World Demo! Click anywhere to interact.', 5000);
        }, 2000);
        
        // Show keyboard shortcuts after a delay
        setTimeout(() => {
            this.showNotification('💡 Tip: Use SPACE to change message, T for theme, A to animate!', 4000);
        }, 8000);
    }

    showNotification(message, duration = 3000) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            font-size: 0.875rem;
            max-width: 300px;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    // Add some fun easter eggs
    addEasterEggs() {
        let clickSequence = [];
        const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
        
        document.addEventListener('keydown', (e) => {
            clickSequence.push(e.key);
            if (clickSequence.length > konamiCode.length) {
                clickSequence.shift();
            }
            
            if (JSON.stringify(clickSequence) === JSON.stringify(konamiCode)) {
                this.activateEasterEgg();
                clickSequence = [];
            }
        });
    }

    activateEasterEgg() {
        const messageElement = document.getElementById('hello-message');
        messageElement.textContent = '🎉 Easter Egg Found! 🎉';
        messageElement.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7)';
        messageElement.style.backgroundSize = '400% 400%';
        messageElement.style.backgroundClip = 'text';
        messageElement.style.webkitBackgroundClip = 'text';
        messageElement.style.webkitTextFillColor = 'transparent';
        messageElement.style.animation = 'gradient 2s ease infinite';
        
        // Add gradient animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
        `;
        document.head.appendChild(style);
        
        this.showNotification('🎉 Konami Code activated! You found the easter egg!', 3000);
        
        setTimeout(() => {
            messageElement.style.background = '';
            messageElement.style.backgroundClip = '';
            messageElement.style.webkitBackgroundClip = '';
            messageElement.style.webkitTextFillColor = '';
            messageElement.style.animation = '';
            messageElement.textContent = this.messages[this.currentMessageIndex];
        }, 5000);
    }
}

// Initialize the demo when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const demo = new HelloWorldDemo();
    demo.addEasterEggs();
    
    // Add some console messages for developers
    console.log('👋 Hello World Demo loaded!');
    console.log('🎮 Try these keyboard shortcuts:');
    console.log('  - SPACE: Change message');
    console.log('  - T: Toggle theme');
    console.log('  - A: Animate text');
    console.log('  - ↑↑↓↓←→←→: Secret code 😉');
    
    // Performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                console.log(`⚡ Demo loaded in ${loadTime}ms`);
            }, 0);
        });
    }
});