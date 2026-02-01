const express = require('express');
const router = express.Router();
const db = require('../database');

// Get all templates
router.get('/', (req, res) => {
    try {
        const { category } = req.query;
        const templates = db.templates.getAll(category);
        res.json({ success: true, data: templates });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single template
router.get('/:id', (req, res) => {
    try {
        const template = db.templates.getById(req.params.id);
        if (!template) {
            return res.status(404).json({ success: false, error: 'Template not found' });
        }
        res.json({ success: true, data: template });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get template categories
router.get('/meta/categories', (req, res) => {
    try {
        const categories = db.templates.getCategories();
        res.json({ success: true, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
