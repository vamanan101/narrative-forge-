/**
 * NarrativeForge - Authentication Module
 * Handles client-side authentication state and UI
 */

const Auth = {
    currentUser: null,

    // Initialize auth state on page load
    async init() {
        await this.checkAuthState();
        this.bindEvents();
    },

    // Check if user is logged in
    async checkAuthState() {
        try {
            const response = await fetch('/api/auth/me', {
                credentials: 'include'
            });
            const data = await response.json();

            if (data.success && data.user) {
                this.currentUser = data.user;
                this.updateUI(true);
            } else {
                this.currentUser = null;
                this.updateUI(false);
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            this.currentUser = null;
            this.updateUI(false);
        }
    },

    // Bind event listeners
    bindEvents() {
        // Login button
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.openAuthModal('login'));
        }

        // User menu toggle
        const userMenuBtn = document.getElementById('userMenuBtn');
        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', () => this.toggleUserMenu());
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Auth modal tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Login form submit
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Register form submit
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Close modal
        const authModalClose = document.getElementById('closeAuthModal');
        if (authModalClose) {
            authModalClose.addEventListener('click', () => this.closeAuthModal());
        }

        // Close on overlay click
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.querySelector('.modal-overlay').addEventListener('click', () => this.closeAuthModal());
        }

        // Close user menu when clicking outside
        document.addEventListener('click', (e) => {
            const userMenu = document.getElementById('userMenu');
            const userMenuBtn = document.getElementById('userMenuBtn');
            if (userMenu && !userMenu.contains(e.target) && !userMenuBtn?.contains(e.target)) {
                userMenu.classList.remove('active');
            }
        });
    },

    // Open auth modal
    openAuthModal(tab = 'login') {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.classList.add('active');
            this.switchTab(tab);
            this.clearErrors();
            document.body.style.overflow = 'hidden';
        }
    },

    // Close auth modal
    closeAuthModal() {
        const modal = document.getElementById('authModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            this.clearErrors();
        }
    },

    // Switch between login and register tabs
    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update form visibility
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.toggle('active', form.id === `${tabName}Form`);
        });
    },

    // Handle login form submission
    async handleLogin(e) {
        e.preventDefault();
        this.clearErrors();

        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!username || !password) {
            this.showError('loginError', 'Please fill in all fields');
            return;
        }

        this.setLoading('loginBtn', true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (data.success) {
                this.currentUser = data.user;
                this.updateUI(true);
                this.closeAuthModal();
                this.showToast('Welcome back, ' + data.user.displayName + '!', 'success');
            } else {
                this.showError('loginError', data.error || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showError('loginError', 'An error occurred. Please try again.');
        } finally {
            this.setLoading('loginBtn', false);
        }
    },

    // Handle register form submission
    async handleRegister(e) {
        e.preventDefault();
        this.clearErrors();

        const username = document.getElementById('registerUsername').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        // Client-side validation
        if (!username || !email || !password || !confirmPassword) {
            this.showError('registerError', 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            this.showError('registerError', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            this.showError('registerError', 'Password must be at least 6 characters');
            return;
        }

        this.setLoading('registerBtn', true);

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ username, email, password })
            });

            const data = await response.json();

            if (data.success) {
                this.currentUser = data.user;
                this.updateUI(true);
                this.closeAuthModal();
                this.showToast('Account created! Welcome, ' + data.user.displayName + '!', 'success');
            } else {
                this.showError('registerError', data.error || 'Registration failed');
            }
        } catch (error) {
            console.error('Register error:', error);
            this.showError('registerError', 'An error occurred. Please try again.');
        } finally {
            this.setLoading('registerBtn', false);
        }
    },

    // Logout
    async logout() {
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include'
            });

            const data = await response.json();

            if (data.success) {
                this.currentUser = null;
                this.updateUI(false);
                this.showToast('You have been logged out', 'info');
            }
        } catch (error) {
            console.error('Logout error:', error);
        }

        // Close user menu
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.classList.remove('active');
        }
    },

    // Toggle user menu dropdown
    toggleUserMenu() {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.classList.toggle('active');
        }
    },

    // Update UI based on auth state
    updateUI(isLoggedIn) {
        const loginBtn = document.getElementById('loginBtn');
        const userMenuContainer = document.getElementById('userMenuContainer');
        const userDisplayName = document.getElementById('userDisplayName');

        if (isLoggedIn && this.currentUser) {
            // Show user menu, hide login button
            if (loginBtn) loginBtn.style.display = 'none';
            if (userMenuContainer) userMenuContainer.style.display = 'flex';
            if (userDisplayName) userDisplayName.textContent = this.currentUser.displayName;
        } else {
            // Show login button, hide user menu
            if (loginBtn) loginBtn.style.display = 'flex';
            if (userMenuContainer) userMenuContainer.style.display = 'none';
        }
    },

    // Show error message
    showError(elementId, message) {
        const errorEl = document.getElementById(elementId);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.style.display = 'block';
        }
    },

    // Clear all error messages
    clearErrors() {
        document.querySelectorAll('.auth-error').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    },

    // Set loading state on button
    setLoading(buttonId, isLoading) {
        const btn = document.getElementById(buttonId);
        if (btn) {
            btn.disabled = isLoading;
            btn.classList.toggle('loading', isLoading);
        }
    },

    // Show toast notification (uses existing toast system if available)
    showToast(message, type = 'info') {
        if (typeof window.showToast === 'function') {
            window.showToast(message, type);
        } else {
            // Fallback toast implementation
            const container = document.getElementById('toastContainer');
            if (!container) return;

            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;
            toast.innerHTML = `
                <span class="toast-message">${message}</span>
                <button class="toast-close">&times;</button>
            `;

            container.appendChild(toast);

            // Auto-remove after 3 seconds
            setTimeout(() => {
                toast.classList.add('toast-exit');
                setTimeout(() => toast.remove(), 300);
            }, 3000);

            // Close on click
            toast.querySelector('.toast-close').addEventListener('click', () => {
                toast.remove();
            });
        }
    }
};

// Initialize auth when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});

// Export for use in other modules
window.Auth = Auth;
