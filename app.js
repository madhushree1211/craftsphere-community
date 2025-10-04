// CraftSphere Community Application
class CraftSphereApp {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.products = [];
        this.categories = [];
        this.messages = [];
        this.dashboardData = {};
        this.nextProductId = 6;

        this.init();
    }

    init() {
        this.loadMockData();
        this.setupEventListeners();
        this.setupRouting();
        this.handleInitialRoute();
    }

    loadMockData() {
        // Load categories
        this.categories = [
            { name: "Crochets", icon: "🧶" },
            { name: "Decors", icon: "🎨" },
            { name: "Gifts", icon: "🎁" },
            { name: "Wearables", icon: "👕" },
            { name: "Portraits", icon: "🖼️" }
        ];

        // Load sample products
        this.products = [
            { id: 1, name: "Deadpool Crochet Plushie", price: 1199, category: "Crochets", earnings: 199, description: "High-quality handcrafted Deadpool plushie" },
            { id: 2, name: "Spiderman Crochet Plushie", price: 1249, category: "Crochets", earnings: 249, description: "Amazing Spiderman crochet creation" },
            { id: 3, name: "Batman Crochet Plushie", price: 999, category: "Crochets", earnings: 199, description: "Dark Knight in crochet form" },
            { id: 4, name: "Captain America Crochet Plushie", price: 1299, category: "Crochets", earnings: 299, description: "First Avenger crochet masterpiece" },
            { id: 5, name: "Ironman Crochet Plushie", price: 1199, category: "Crochets", earnings: 199, description: "Genius, billionaire, playboy, philanthropist in yarn" }
        ];

        // Load sample messages
        this.messages = [
            { id: 1, customer: "NAVEEN NAIR", message: "Hey there buddy!", time: "8 min ago", status: "online", info: "ORDERS" },
            { id: 2, customer: "AAKAV MEERA", message: "Great product!", time: "5 hrs ago", status: "online", info: "ITEMS" },
            { id: 3, customer: "ARYA KAPOOR", message: "When will it arrive?", time: "1 day ago", status: "offline", info: "DELIVERY" },
            { id: 4, customer: "TANVI SINGH", message: "Love the quality!", time: "2 days ago", status: "offline", info: "REVIEW" }
        ];

        // Load dashboard data
        this.dashboardData = {
            totalCustomers: 245,
            newCustomers: 12,
            returningCustomers: 233,
            pendingOrders: [
                { id: 1, product: "Wolf Crochet Plushie", price: 899, date: "Sep 10" },
                { id: 2, product: "Deadpool Crochet Plushie", price: 1899, date: "Feb 4" },
                { id: 3, product: "Solaced Cherry Bag", price: 1499, date: "Jan 23" }
            ]
        };
    }

    setupEventListeners() {
        // Navigation toggle for mobile
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');

        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('show');
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        // Form submissions
        this.setupFormHandlers();

        // Tab switching
        this.setupTabHandlers();
    }

    setupFormHandlers() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Signup form
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup();
            });
        }

        // New product form
        const newProductForm = document.getElementById('newProductForm');
        if (newProductForm) {
            newProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewProduct();
            });
        }
    }

    setupTabHandlers() {
        // Handle tab switching
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab')) {
                const tabs = e.target.parentElement.querySelectorAll('.tab');
                tabs.forEach(tab => tab.classList.remove('active'));
                e.target.classList.add('active');

                // Handle tab content switching
                const tabName = e.target.getAttribute('data-tab');
                this.switchTabContent(tabName);
            }
        });
    }

    switchTabContent(tabName) {
        // This would handle different tab content based on the tab name
        console.log('Switching to tab:', tabName);
    }

    setupRouting() {
        // Handle hash changes for routing
        window.addEventListener('hashchange', () => {
            this.handleRoute();
        });

        // Handle back/forward buttons
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });
    }

    handleInitialRoute() {
        // Handle the initial page load
        if (window.location.hash) {
            this.handleRoute();
        } else {
            this.showPage('landing-page');
        }
    }

    handleRoute() {
        const hash = window.location.hash.slice(1); // Remove the #
        const route = hash.replace('/', '') || 'landing';

        // Map routes to page IDs
        const routeMap = {
            'landing': 'landing-page',
            'welcome': 'welcome-page',
            'login': 'login-page',
            'signup': 'signup-page',
            'home': 'home-page',
            'my-products': 'my-products-page',
            'new-product': 'new-product-page',
            'account': 'account-page',
            'inbox': 'inbox-page',
            'dashboard': 'dashboard-page'
        };

        const pageId = routeMap[route] || 'landing-page';

        // Check authentication for protected routes
        const protectedRoutes = ['home', 'my-products', 'new-product', 'account', 'inbox', 'dashboard'];
        if (protectedRoutes.includes(route) && !this.isAuthenticated) {
            this.navigateTo('/login');
            return;
        }

        this.showPage(pageId);
        this.updatePageContent(route);
    }

    showPage(pageId) {
        // Hide all pages
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.add('hidden'));

        // Show the target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }

        // Show/hide navigation based on authentication and page
        const header = document.getElementById('header');
        const publicPages = ['landing-page', 'welcome-page', 'login-page', 'signup-page'];

        if (publicPages.includes(pageId)) {
            header.classList.add('hidden');
        } else if (this.isAuthenticated) {
            header.classList.remove('hidden');
        }
    }

    updatePageContent(route) {
        switch (route) {
            case 'home':
                this.populateHomeContent();
                break;
            case 'my-products':
                this.populateProductsContent();
                break;
            case 'account':
                this.populateAccountContent();
                break;
            case 'inbox':
                this.populateInboxContent();
                break;
            case 'dashboard':
                this.populateDashboardContent();
                break;
        }
    }

    populateHomeContent() {
        const categoryGrid = document.getElementById('categoryGrid');
        if (categoryGrid) {
            categoryGrid.innerHTML = this.categories.map(category => `
                <div class="category-item" onclick="app.viewCategory('${category.name}')">
                    <div class="category-name">${category.name.toUpperCase()}</div>
                </div>
            `).join('');
        }
    }

    populateProductsContent() {
        const productsList = document.getElementById('productsList');
        if (productsList) {
            productsList.innerHTML = this.products.map(product => `
                <div class="product-item">
                    <div class="product-image">${this.getProductIcon(product.category)}</div>
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">₹${product.price}</div>
                    </div>
                    <div class="product-earning">₹${product.earnings}</div>
                </div>
            `).join('');
        }
    }

    populateAccountContent() {
        const reviewsList = document.getElementById('reviewsList');
        if (reviewsList) {
            const reviews = [
                { name: "Vishal Pandey", text: "Great work 😊", time: "1hr ago" },
                { name: "Susanna James", text: "Plant Pots", time: "May 22" },
                { name: "Marvin McKinney", text: "Mascot Portraits", time: "Nov 5" }
            ];

            reviewsList.innerHTML = reviews.map(review => `
                <div class="review-item">
                    <div class="review-avatar">${review.name.charAt(0)}</div>
                    <div class="review-content">
                        <div class="review-name">${review.name}</div>
                        <div class="review-text">${review.text}</div>
                    </div>
                    <div class="review-actions">
                        <button class="action-btn">💬</button>
                        <button class="action-btn">❤️</button>
                        <button class="action-btn">🔗</button>
                    </div>
                </div>
            `).join('');
        }
    }

    populateInboxContent() {
        const messagesList = document.getElementById('messagesList');
        if (messagesList) {
            messagesList.innerHTML = this.messages.map(message => `
                <div class="message-item">
                    <div class="message-avatar">${message.customer.split(' ').map(n => n[0]).join('')}</div>
                    <div class="message-content">
                        <div class="message-name">${message.customer}</div>
                        <div class="message-text">${message.message}</div>
                        <div class="message-time">${message.time}</div>
                    </div>
                    <div class="message-status">
                        <div class="status-indicator ${message.status}"></div>
                        <span class="message-badge">${message.info}</span>
                    </div>
                </div>
            `).join('');
        }
    }

    populateDashboardContent() {
        const ordersList = document.getElementById('ordersList');
        if (ordersList) {
            ordersList.innerHTML = this.dashboardData.pendingOrders.map(order => `
                <div class="order-item">
                    <div class="order-image">🧸</div>
                    <div class="order-info">
                        <div class="order-name">${order.product}</div>
                        <div class="order-date">${order.date}</div>
                    </div>
                    <div class="order-price">₹${order.price}</div>
                    <button class="order-more">⋯</button>
                </div>
            `).join('');
        }
    }

    getProductIcon(category) {
        const icons = {
            'Crochets': '🧸',
            'Decors': '🎨',
            'Gifts': '🎁',
            'Wearables': '👕',
            'Portraits': '🖼️'
        };
        return icons[category] || '📦';
    }

    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (email && password) {
            // Simulate successful login
            this.isAuthenticated = true;
            this.currentUser = { email: email, name: 'User' };

            // Show success message
            this.showNotification('Login successful!', 'success');

            // Redirect to home
            setTimeout(() => {
                this.navigateTo('/home');
            }, 1000);
        } else {
            this.showNotification('Please fill in all fields', 'error');
        }
    }

    handleSignup() {
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (email && password) {
            // Simulate successful signup
            this.isAuthenticated = true;
            this.currentUser = { email: email, name: 'User' };

            this.showNotification('Account created successfully!', 'success');

            setTimeout(() => {
                this.navigateTo('/home');
            }, 1000);
        } else {
            this.showNotification('Please fill in all required fields', 'error');
        }
    }

    handleNewProduct() {
        const name = document.getElementById('productName').value;
        const description = document.getElementById('productDescription').value;
        const price = parseInt(document.getElementById('productPrice').value);
        const category = document.getElementById('productCategory').value;

        if (name && description && price && category) {
            const newProduct = {
                id: this.nextProductId++,
                name: name,
                description: description,
                price: price,
                category: category,
                earnings: 0
            };

            this.products.push(newProduct);

            this.showNotification('Product added successfully!', 'success');

            // Reset form
            document.getElementById('newProductForm').reset();

            setTimeout(() => {
                this.navigateTo('/my-products');
            }, 1000);
        } else {
            this.showNotification('Please fill in all fields', 'error');
        }
    }

    logout() {
        this.isAuthenticated = false;
        this.currentUser = null;
        this.showNotification('Logged out successfully', 'info');
        this.navigateTo('/landing');
    }

    navigateTo(route) {
        window.location.hash = route;
    }

    viewCategory(categoryName) {
        console.log('Viewing category:', categoryName);
        // This would filter products by category
        this.navigateTo('/my-products');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;

        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '16px 24px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            maxWidth: '300px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        });

        // Set background color based on type
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#008B8B',
            warning: '#ff9800'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
}

// Global navigation function
window.navigateTo = function(route) {
    if (window.app) {
        window.app.navigateTo(route);
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CraftSphereApp();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CraftSphereApp;
}