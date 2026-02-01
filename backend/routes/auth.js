/**
 * Authentication Routes
 * Handles user registration, login, logout, and session management
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const Database = require('../database');
const { validateUser, validateLogin } = require('../validator');

// POST /api/auth/register - Create new user account
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, displayName } = req.body;

        // Validate input
        const validation = validateUser({ username, email, password });
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                error: 'Validation failed',
                details: validation.errors
            });
        }

        // Check if username already exists
        const existingUsername = Database.users.getByUsername(username);
        if (existingUsername) {
            return res.status(409).json({
                success: false,
                error: 'Username already taken'
            });
        }

        // Check if email already exists
        const existingEmail = Database.users.getByEmail(email);
        if (existingEmail) {
            return res.status(409).json({
                success: false,
                error: 'Email already registered'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Create user
        const user = Database.users.create({
            username,
            email,
            passwordHash,
            displayName: displayName || username
        });

        // Set session
        req.session.userId = user.id;
        req.session.username = user.username;

        res.status(201).json({
            success: true,
            message: 'Account created successfully',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                displayName: user.displayName
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create account'
        });
    }
});

// POST /api/auth/login - Authenticate user
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate input
        const validation = validateLogin({ username, password });
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                error: 'Validation failed',
                details: validation.errors
            });
        }

        // Find user by username
        const user = Database.users.getByUsername(username);
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid username or password'
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: 'Invalid username or password'
            });
        }

        // Set session
        req.session.userId = user.id;
        req.session.username = user.username;

        res.json({
            success: true,
            message: 'Login successful',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                displayName: user.displayName
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            error: 'Login failed'
        });
    }
});

// POST /api/auth/logout - End session
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: 'Failed to logout'
            });
        }
        res.clearCookie('connect.sid');
        res.json({
            success: true,
            message: 'Logged out successfully'
        });
    });
});

// GET /api/auth/me - Get current user
router.get('/me', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({
            success: false,
            error: 'Not authenticated',
            user: null
        });
    }

    const user = Database.users.getById(req.session.userId);
    if (!user) {
        req.session.destroy();
        return res.status(401).json({
            success: false,
            error: 'User not found',
            user: null
        });
    }

    res.json({
        success: true,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            displayName: user.displayName
        }
    });
});

module.exports = router;
