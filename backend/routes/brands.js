const express = require('express');
const router = express.Router();
const db = require('../database');
const { validateBrand, formatValidationError } = require('../validator');

// Get all brands
router.get('/', (req, res) => {
    try {
        const brands = db.brands.getAll();
        res.json({ success: true, data: brands });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single brand by ID
router.get('/:id', (req, res) => {
    try {
        const brand = db.brands.getById(req.params.id);
        if (!brand) {
            return res.status(404).json({ success: false, error: 'Brand not found' });
        }
        res.json({ success: true, data: brand });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create new brand
router.post('/', (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ success: false, error: 'Brand name is required' });
        }

        const brand = db.brands.create(req.body);
        res.status(201).json({ success: true, data: brand });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update brand
router.put('/:id', (req, res) => {
    try {
        const brand = db.brands.update(req.params.id, req.body);
        if (!brand) {
            return res.status(404).json({ success: false, error: 'Brand not found' });
        }
        res.json({ success: true, data: brand });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete brand
router.delete('/:id', (req, res) => {
    try {
        const deleted = db.brands.delete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, error: 'Brand not found' });
        }
        res.json({ success: true, message: 'Brand deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
