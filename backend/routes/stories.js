const express = require('express');
const router = express.Router();
const db = require('../database');
const storyGenerator = require('../storyGenerator');
const { validateStoryGeneration, validateStoryUpdate, formatValidationError } = require('../validator');

// Get all stories
router.get('/', (req, res) => {
    try {
        const stories = db.stories.getAll(req.query);
        res.json({ success: true, data: stories });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single story
router.get('/:id', (req, res) => {
    try {
        const story = db.stories.getById(req.params.id);
        if (!story) {
            return res.status(404).json({ success: false, error: 'Story not found' });
        }
        res.json({ success: true, data: story });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Generate a new story
router.post('/generate', (req, res) => {
    try {
        const { brandId, storyType, tone, customBrandData } = req.body;

        let brandData;

        // Either use existing brand or custom brand data
        if (brandId) {
            const brand = db.brands.getById(brandId);
            if (!brand) {
                return res.status(404).json({ success: false, error: 'Brand not found' });
            }
            brandData = {
                id: brand.id,
                name: brand.name,
                industry: brand.industry,
                mission: brand.mission,
                vision: brand.vision,
                values: brand.values,
                targetAudience: brand.target_audience,
                tagline: brand.tagline,
                foundingStory: brand.founding_story,
                uniqueProposition: brand.unique_proposition
            };
        } else if (customBrandData) {
            brandData = {
                id: null,
                ...customBrandData
            };
        } else {
            return res.status(400).json({
                success: false,
                error: 'Either brandId or customBrandData is required'
            });
        }

        const generatedStory = storyGenerator.generateStory(
            brandData,
            storyType || 'brand-origin',
            { tone: tone || 'professional' }
        );

        // Save the generated story
        const story = db.stories.create({
            id: generatedStory.id,
            brandId: brandId || null,
            title: generatedStory.title,
            content: generatedStory.content,
            storyType: generatedStory.storyType,
            narrativeElements: generatedStory.narrativeElements,
            tone: generatedStory.tone,
            wordCount: generatedStory.wordCount
        });

        res.status(201).json({ success: true, data: story });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update story
router.put('/:id', (req, res) => {
    try {
        const story = db.stories.update(req.params.id, req.body);
        if (!story) {
            return res.status(404).json({ success: false, error: 'Story not found' });
        }
        res.json({ success: true, data: story });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete story
router.delete('/:id', (req, res) => {
    try {
        const deleted = db.stories.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, error: 'Story not found' });
        }
        res.json({ success: true, message: 'Story deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Regenerate story with different parameters
router.post('/:id/regenerate', (req, res) => {
    try {
        const existing = db.stories.getById(req.params.id);
        if (!existing) {
            return res.status(404).json({ success: false, error: 'Story not found' });
        }

        const { tone, storyType } = req.body;

        let brandData;
        if (existing.brand_id) {
            const brand = db.brands.getById(existing.brand_id);
            if (!brand) {
                return res.status(400).json({
                    success: false,
                    error: 'Associated brand not found'
                });
            }
            brandData = {
                id: brand.id,
                name: brand.name,
                industry: brand.industry,
                mission: brand.mission,
                vision: brand.vision,
                values: brand.values,
                targetAudience: brand.target_audience,
                tagline: brand.tagline,
                foundingStory: brand.founding_story,
                uniqueProposition: brand.unique_proposition
            };
        } else {
            return res.status(400).json({
                success: false,
                error: 'Cannot regenerate story without associated brand'
            });
        }

        const generatedStory = storyGenerator.generateStory(
            brandData,
            storyType || existing.story_type,
            { tone: tone || existing.tone }
        );

        const story = db.stories.update(req.params.id, {
            title: generatedStory.title,
            content: generatedStory.content,
            storyType: generatedStory.storyType,
            narrativeElements: generatedStory.narrativeElements,
            tone: generatedStory.tone,
            wordCount: generatedStory.wordCount
        });

        res.json({ success: true, data: story });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
