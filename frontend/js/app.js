/**
 * NarrativeForge - Main Application
 * Brand Storytelling Platform
 */

// API Configuration
const API_BASE = window.location.origin + '/api';

// Application State
const AppState = {
    currentStep: 1,
    brands: [],
    stories: [],
    templates: [],
    currentStory: null,
    currentBrand: null,
    isLoading: false,
    theme: localStorage.getItem('theme') || 'light'
};

// ========================================
// API Service
// ========================================

const API = {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE}${endpoint}`, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Request failed');
            }
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // Brands
    async getBrands() {
        return this.request('/brands');
    },

    async createBrand(brandData) {
        return this.request('/brands', {
            method: 'POST',
            body: JSON.stringify(brandData)
        });
    },

    async updateBrand(id, brandData) {
        return this.request(`/brands/${id}`, {
            method: 'PUT',
            body: JSON.stringify(brandData)
        });
    },

    async deleteBrand(id) {
        return this.request(`/brands/${id}`, {
            method: 'DELETE'
        });
    },

    // Stories
    async getStories(filters = {}) {
        const params = new URLSearchParams(filters);
        return this.request(`/stories?${params}`);
    },

    async getStory(id) {
        return this.request(`/stories/${id}`);
    },

    async generateStory(data) {
        return this.request('/stories/generate', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    async updateStory(id, data) {
        return this.request(`/stories/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    async deleteStory(id) {
        return this.request(`/stories/${id}`, {
            method: 'DELETE'
        });
    },

    async regenerateStory(id, data) {
        return this.request(`/stories/${id}/regenerate`, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    // Templates
    async getTemplates(category = null) {
        const params = category ? `?category=${category}` : '';
        return this.request(`/templates${params}`);
    }
};

// ========================================
// Utility Functions
// ========================================

const Utils = {
    // Show toast notification
    showToast(message, type = 'info', title = null) {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">&times;</button>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.remove();
        }, 5000);

        // Manual close
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });
    },

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Truncate text
    truncate(text, length = 150) {
        if (!text) return '';
        if (text.length <= length) return text;
        return text.substring(0, length).trim() + '...';
    },

    // Get story type display name
    getStoryTypeName(type) {
        const names = {
            'brand-origin': 'Brand Origin',
            'product-launch': 'Product Launch',
            'customer-success': 'Customer Success',
            'vision-narrative': 'Vision Narrative',
            'narrative-architecture': 'Narrative Architecture'
        };
        return names[type] || type;
    },

    // Get story type icon
    getStoryTypeIcon(type) {
        const icons = {
            'brand-origin': '🏛️',
            'product-launch': '🚀',
            'customer-success': '🌟',
            'vision-narrative': '🔭',
            'narrative-architecture': '📐'
        };
        return icons[type] || '📖';
    },

    // Parse markdown to HTML (simple version)
    parseMarkdown(text) {
        if (!text) return '';

        return text
            // Headers
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            // Bold
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Italic
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            // Blockquotes
            .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
            // Lists
            .replace(/^- (.*$)/gim, '<li>$1</li>')
            .replace(/^✓ (.*$)/gim, '<li class="check">✓ $1</li>')
            // Line breaks
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// ========================================
// UI Controller
// ========================================

const UI = {
    // Initialize UI
    init() {
        this.initTheme();
        this.initNavigation();
        this.initFormSteps();
        this.initFilters();
        this.initModals();
        this.hideLoadingScreen();
        this.initParticles();
    },

    // Hide loading screen
    hideLoadingScreen() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            loadingScreen.classList.add('hidden');
        }, 1500);
    },

    // Initialize theme
    initTheme() {
        document.documentElement.setAttribute('data-theme', AppState.theme);
        this.updateThemeIcon();

        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', AppState.theme);
            localStorage.setItem('theme', AppState.theme);
            this.updateThemeIcon();
        });
    },

    updateThemeIcon() {
        const icon = document.querySelector('.theme-icon');
        icon.textContent = AppState.theme === 'light' ? '🌙' : '☀️';
    },

    // Initialize navigation
    initNavigation() {
        const nav = document.getElementById('mainNav');

        // Scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });

        // Smooth scroll for nav links
        document.querySelectorAll('.nav-links a, .hero-actions a').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });

        // Mobile menu toggle
        const mobileToggle = document.getElementById('navMobileToggle');
        const navLinks = document.querySelector('.nav-links');

        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    },

    // Initialize form steps
    initFormSteps() {
        const nextStep1 = document.getElementById('nextStep1');
        const nextStep2 = document.getElementById('nextStep2');
        const prevStep2 = document.getElementById('prevStep2');
        const startOver = document.getElementById('startOver');

        nextStep1.addEventListener('click', () => {
            const brandName = document.getElementById('brandName').value;
            if (!brandName.trim()) {
                Utils.showToast('Please enter a brand name', 'warning');
                return;
            }
            this.goToStep(2);
        });

        prevStep2.addEventListener('click', () => {
            this.goToStep(1);
        });

        nextStep2.addEventListener('click', () => {
            this.generateStory();
        });

        startOver.addEventListener('click', () => {
            this.resetForm();
            this.goToStep(1);
        });
    },

    // Go to specific form step
    goToStep(step) {
        AppState.currentStep = step;

        // Update step indicators
        document.querySelectorAll('.step').forEach((el, index) => {
            el.classList.remove('active', 'completed');
            if (index + 1 < step) {
                el.classList.add('completed');
            } else if (index + 1 === step) {
                el.classList.add('active');
            }
        });

        // Show correct form step
        document.querySelectorAll('.form-step').forEach((el) => {
            el.classList.remove('active');
            if (parseInt(el.dataset.step) === step) {
                el.classList.add('active');
            }
        });
    },

    // Reset form
    resetForm() {
        document.getElementById('storyCreatorForm').reset();
        AppState.currentStory = null;
        AppState.currentBrand = null;
    },

    // Generate story
    async generateStory() {
        this.goToStep(3);

        const loading = document.getElementById('storyLoading');
        const result = document.getElementById('storyResult');

        loading.style.display = 'flex';
        result.style.display = 'none';

        try {
            // Collect form data
            const formData = {
                name: document.getElementById('brandName').value,
                industry: document.getElementById('industry').value,
                mission: document.getElementById('mission').value,
                vision: document.getElementById('vision').value,
                values: document.getElementById('values').value,
                targetAudience: document.getElementById('targetAudience').value,
                tagline: document.getElementById('tagline').value,
                foundingStory: document.getElementById('foundingStory').value,
                uniqueProposition: document.getElementById('uniqueProposition').value
            };

            const storyType = document.querySelector('input[name="storyType"]:checked').value;
            const tone = document.querySelector('input[name="tone"]:checked').value;

            // Generate story
            const response = await API.generateStory({
                customBrandData: formData,
                storyType: storyType,
                tone: tone
            });

            if (response.success) {
                AppState.currentStory = response.data;
                this.displayStory(response.data);
                Utils.showToast('Story generated successfully!', 'success');
            }
        } catch (error) {
            Utils.showToast('Failed to generate story. Please try again.', 'error');
            console.error(error);
        } finally {
            loading.style.display = 'none';
            result.style.display = 'block';
        }
    },

    // Display generated story
    displayStory(story) {
        document.getElementById('storyTitle').textContent = story.title;
        document.getElementById('storyContent').innerHTML = Utils.parseMarkdown(story.content);
        document.getElementById('storyWordCount').querySelector('span').textContent = `${story.word_count} words`;
        document.getElementById('storyType').querySelector('span').textContent = Utils.getStoryTypeName(story.story_type);
    },

    // Initialize filters
    initFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterStories(btn.dataset.filter);
            });
        });
    },

    // Filter stories
    async filterStories(filter) {
        const grid = document.getElementById('storiesGrid');
        const empty = document.getElementById('storiesEmpty');

        // Show loading skeleton
        grid.innerHTML = `
            <div class="skeleton skeleton-card"></div>
            <div class="skeleton skeleton-card"></div>
            <div class="skeleton skeleton-card"></div>
        `;

        try {
            const params = filter === 'all' ? {} : { storyType: filter };
            const response = await API.getStories(params);

            if (response.success && response.data.length > 0) {
                empty.style.display = 'none';
                this.renderStoryCards(response.data);
            } else {
                grid.innerHTML = '';
                empty.style.display = 'block';
            }
        } catch (error) {
            console.error(error);
            grid.innerHTML = '';
            empty.style.display = 'block';
        }
    },

    // Render story cards
    renderStoryCards(stories) {
        const grid = document.getElementById('storiesGrid');
        grid.innerHTML = '';

        stories.forEach(story => {
            const card = document.createElement('div');
            card.className = 'story-card animate-fade-in';
            card.innerHTML = `
                <div class="story-card-header">
                    <span class="story-card-type">
                        ${Utils.getStoryTypeIcon(story.story_type)}
                        ${Utils.getStoryTypeName(story.story_type)}
                    </span>
                    <h3 class="story-card-title">${story.title}</h3>
                </div>
                <div class="story-card-body">
                    <p class="story-card-preview">${Utils.truncate(story.content.replace(/[#*`]/g, ''), 200)}</p>
                    <div class="story-card-meta">
                        <span class="story-card-meta-item">
                            📝 ${story.word_count} words
                        </span>
                        <span class="story-card-meta-item">
                            📅 ${Utils.formatDate(story.created_at)}
                        </span>
                    </div>
                </div>
                <div class="story-card-footer">
                    <div class="story-card-actions">
                        <button class="story-card-btn" data-action="view" data-id="${story.id}" data-tooltip="View">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                        </button>
                        <button class="story-card-btn" data-action="edit" data-id="${story.id}" data-tooltip="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="story-card-btn" data-action="share" data-id="${story.id}" data-tooltip="Share">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="18" cy="5" r="3"/>
                                <circle cx="6" cy="12" r="3"/>
                                <circle cx="18" cy="19" r="3"/>
                                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                            </svg>
                        </button>
                        <button class="story-card-btn delete" data-action="delete" data-id="${story.id}" data-tooltip="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </div>
            `;

            // Add event listeners
            card.querySelectorAll('.story-card-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const action = btn.dataset.action;
                    const id = btn.dataset.id;
                    this.handleStoryAction(action, id, story);
                });
            });

            grid.appendChild(card);
        });
    },

    // Handle story card actions
    async handleStoryAction(action, id, story) {
        switch (action) {
            case 'view':
                AppState.currentStory = story;
                StoryEditor.openViewer(story);
                break;
            case 'edit':
                AppState.currentStory = story;
                StoryEditor.openEditor(story);
                break;
            case 'share':
                AppState.currentStory = story;
                ShareModule.openModal(story);
                break;
            case 'delete':
                if (confirm('Are you sure you want to delete this story?')) {
                    try {
                        await API.deleteStory(id);
                        Utils.showToast('Story deleted successfully', 'success');
                        this.filterStories('all');
                    } catch (error) {
                        Utils.showToast('Failed to delete story', 'error');
                    }
                }
                break;
        }
    },

    // Initialize modals
    initModals() {
        // Close modal on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                overlay.closest('.modal').classList.remove('active');
            });
        });

        // Edit story button
        document.getElementById('editStory').addEventListener('click', () => {
            if (AppState.currentStory) {
                StoryEditor.openEditor(AppState.currentStory);
            }
        });

        // Regenerate story button
        document.getElementById('regenerateStory').addEventListener('click', async () => {
            if (AppState.currentStory) {
                const tone = document.querySelector('input[name="tone"]:checked').value;
                const storyType = document.querySelector('input[name="storyType"]:checked').value;

                try {
                    const loading = document.getElementById('storyLoading');
                    const result = document.getElementById('storyResult');

                    loading.style.display = 'flex';
                    result.style.display = 'none';

                    // Get form data again for regeneration
                    const formData = {
                        name: document.getElementById('brandName').value,
                        industry: document.getElementById('industry').value,
                        mission: document.getElementById('mission').value,
                        vision: document.getElementById('vision').value,
                        values: document.getElementById('values').value,
                        targetAudience: document.getElementById('targetAudience').value,
                        tagline: document.getElementById('tagline').value,
                        foundingStory: document.getElementById('foundingStory').value,
                        uniqueProposition: document.getElementById('uniqueProposition').value
                    };

                    const response = await API.generateStory({
                        customBrandData: formData,
                        storyType: storyType,
                        tone: tone
                    });

                    if (response.success) {
                        AppState.currentStory = response.data;
                        this.displayStory(response.data);
                        Utils.showToast('Story regenerated!', 'success');
                    }

                    loading.style.display = 'none';
                    result.style.display = 'block';
                } catch (error) {
                    Utils.showToast('Failed to regenerate story', 'error');
                }
            }
        });

        // Share story button
        document.getElementById('shareStory').addEventListener('click', () => {
            if (AppState.currentStory) {
                ShareModule.openModal(AppState.currentStory);
            }
        });

        // Save story button
        document.getElementById('saveStory').addEventListener('click', async () => {
            if (AppState.currentStory) {
                Utils.showToast('Story saved to gallery!', 'success');
                // Refresh stories gallery
                this.filterStories('all');
            }
        });
    },

    // Initialize particles
    initParticles() {
        const container = document.getElementById('heroParticles');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 10}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(particle);
        }

        // Add float animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
};

// ========================================
// Initialize Application
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    UI.init();

    // Load initial stories
    UI.filterStories('all');

    console.log('🚀 NarrativeForge initialized');
});
