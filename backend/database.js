/**
 * NarrativeForge - In-Memory Database
 * Simple in-memory storage for brands, stories, and templates
 */

const { v4: uuidv4 } = require('uuid');

// In-memory database
const db = {
    brands: new Map(),
    stories: new Map(),
    templates: new Map()
};

// Initialize default templates
const defaultTemplates = [
    {
        id: 'brand-origin',
        name: 'Brand Origin Story',
        description: 'Tell the compelling story of how your brand came to be',
        structure: {
            sections: [
                { type: 'hook', label: 'Opening Hook' },
                { type: 'challenge', label: 'The Challenge' },
                { type: 'discovery', label: 'The Discovery' },
                { type: 'journey', label: 'The Journey' },
                { type: 'mission', label: 'Our Mission Today' },
                { type: 'invitation', label: 'Join Our Story' }
            ]
        },
        category: 'brand',
        variables: ['brandName', 'industry', 'foundingStory', 'mission', 'values'],
        created_at: new Date().toISOString()
    },
    {
        id: 'product-launch',
        name: 'Product Launch Story',
        description: 'Create excitement around your new product',
        structure: {
            sections: [
                { type: 'problem', label: 'The Problem' },
                { type: 'insight', label: 'Our Insight' },
                { type: 'solution', label: 'The Solution' },
                { type: 'benefits', label: 'Transform Your Experience' },
                { type: 'proof', label: 'See It In Action' },
                { type: 'cta', label: 'Get Started' }
            ]
        },
        category: 'product',
        variables: ['productName', 'targetAudience', 'uniqueProposition', 'benefits'],
        created_at: new Date().toISOString()
    },
    {
        id: 'customer-success',
        name: 'Customer Success Story',
        description: 'Showcase how you transformed a customer\'s experience',
        structure: {
            sections: [
                { type: 'introduction', label: 'Meet Our Customer' },
                { type: 'before', label: 'The Challenge They Faced' },
                { type: 'discovery', label: 'Finding Us' },
                { type: 'transformation', label: 'The Transformation' },
                { type: 'results', label: 'The Results' },
                { type: 'future', label: 'What\'s Next' }
            ]
        },
        category: 'success',
        variables: ['customerName', 'industry', 'challenge', 'solution', 'results'],
        created_at: new Date().toISOString()
    },
    {
        id: 'vision-narrative',
        name: 'Vision Narrative',
        description: 'Paint a picture of the future you\'re building',
        structure: {
            sections: [
                { type: 'current', label: 'Where We Are Today' },
                { type: 'vision', label: 'The Future We See' },
                { type: 'impact', label: 'The Impact We\'ll Make' },
                { type: 'roadmap', label: 'How We\'ll Get There' },
                { type: 'invitation', label: 'Be Part of the Journey' }
            ]
        },
        category: 'vision',
        variables: ['brandName', 'vision', 'mission', 'values', 'goals'],
        created_at: new Date().toISOString()
    },
    {
        id: 'narrative-architecture',
        name: 'Complete Narrative Architecture',
        description: 'Connect mission, vision, and customer success into one cohesive story',
        structure: {
            sections: [
                { type: 'mission-foundation', label: 'Our Foundation (Mission)' },
                { type: 'values-bridge', label: 'What We Stand For (Values)' },
                { type: 'customer-proof', label: 'Stories That Prove It (Success)' },
                { type: 'vision-horizon', label: 'Where We\'re Heading (Vision)' },
                { type: 'call-to-action', label: 'Your Place In Our Story' }
            ]
        },
        category: 'architecture',
        variables: ['brandName', 'mission', 'vision', 'values', 'customerStories'],
        created_at: new Date().toISOString()
    }
];

// Initialize templates
defaultTemplates.forEach(template => {
    db.templates.set(template.id, template);
});

// Database operations
const Database = {
    // Brands
    brands: {
        getAll() {
            return Array.from(db.brands.values()).sort((a, b) =>
                new Date(b.created_at) - new Date(a.created_at)
            );
        },

        getById(id) {
            return db.brands.get(id) || null;
        },

        create(data) {
            const brand = {
                id: uuidv4(),
                name: data.name,
                industry: data.industry || null,
                mission: data.mission || null,
                vision: data.vision || null,
                values: data.values || null,
                target_audience: data.targetAudience || null,
                tagline: data.tagline || null,
                founding_story: data.foundingStory || null,
                unique_proposition: data.uniqueProposition || null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };
            db.brands.set(brand.id, brand);
            return brand;
        },

        update(id, data) {
            const existing = db.brands.get(id);
            if (!existing) return null;

            const updated = {
                ...existing,
                name: data.name || existing.name,
                industry: data.industry !== undefined ? data.industry : existing.industry,
                mission: data.mission !== undefined ? data.mission : existing.mission,
                vision: data.vision !== undefined ? data.vision : existing.vision,
                values: data.values !== undefined ? data.values : existing.values,
                target_audience: data.targetAudience !== undefined ? data.targetAudience : existing.target_audience,
                tagline: data.tagline !== undefined ? data.tagline : existing.tagline,
                founding_story: data.foundingStory !== undefined ? data.foundingStory : existing.founding_story,
                unique_proposition: data.uniqueProposition !== undefined ? data.uniqueProposition : existing.unique_proposition,
                updated_at: new Date().toISOString()
            };
            db.brands.set(id, updated);
            return updated;
        },

        delete(id) {
            return db.brands.delete(id);
        }
    },

    // Stories
    stories: {
        getAll(filters = {}) {
            let stories = Array.from(db.stories.values());

            if (filters.brandId) {
                stories = stories.filter(s => s.brand_id === filters.brandId);
            }
            if (filters.storyType) {
                stories = stories.filter(s => s.story_type === filters.storyType);
            }
            if (filters.isPublished !== undefined) {
                stories = stories.filter(s => s.is_published === (filters.isPublished === 'true' || filters.isPublished === true));
            }

            // Add brand name
            stories = stories.map(s => {
                const brand = db.brands.get(s.brand_id);
                return { ...s, brand_name: brand ? brand.name : null };
            });

            return stories.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        },

        getById(id) {
            const story = db.stories.get(id);
            if (!story) return null;

            const brand = db.brands.get(story.brand_id);
            return { ...story, brand_name: brand ? brand.name : null };
        },

        create(data) {
            const story = {
                id: data.id || uuidv4(),
                brand_id: data.brandId || null,
                title: data.title,
                content: data.content,
                story_type: data.storyType,
                narrative_elements: data.narrativeElements || null,
                tone: data.tone || 'professional',
                word_count: data.wordCount || 0,
                is_published: data.isPublished || false,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };
            db.stories.set(story.id, story);
            return story;
        },

        update(id, data) {
            const existing = db.stories.get(id);
            if (!existing) return null;

            const wordCount = data.content
                ? data.content.split(/\s+/).filter(w => w.length > 0).length
                : existing.word_count;

            const updated = {
                ...existing,
                title: data.title !== undefined ? data.title : existing.title,
                content: data.content !== undefined ? data.content : existing.content,
                story_type: data.storyType !== undefined ? data.storyType : existing.story_type,
                narrative_elements: data.narrativeElements !== undefined ? data.narrativeElements : existing.narrative_elements,
                tone: data.tone !== undefined ? data.tone : existing.tone,
                word_count: wordCount,
                is_published: data.isPublished !== undefined ? data.isPublished : existing.is_published,
                updated_at: new Date().toISOString()
            };
            db.stories.set(id, updated);
            return updated;
        },

        delete(id) {
            return db.stories.delete(id);
        }
    },

    // Templates
    templates: {
        getAll(category = null) {
            let templates = Array.from(db.templates.values());

            if (category) {
                templates = templates.filter(t => t.category === category);
            }

            return templates.sort((a, b) => a.name.localeCompare(b.name));
        },

        getById(id) {
            return db.templates.get(id) || null;
        },

        getCategories() {
            const categories = new Set();
            db.templates.forEach(t => categories.add(t.category));
            return Array.from(categories);
        }
    }
};

module.exports = Database;
