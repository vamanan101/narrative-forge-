const express = require('express');
const cors = require('cors');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: process.env.SESSION_SECRET || 'narrative-forge-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }
}));

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Request logging (simple)
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    }
    next();
});

// API Routes
const authRouter = require('./routes/auth');
const brandsRouter = require('./routes/brands');
const storiesRouter = require('./routes/stories');
const templatesRouter = require('./routes/templates');
const exportRouter = require('./routes/export');

app.use('/api/auth', authRouter);
app.use('/api/brands', brandsRouter);
app.use('/api/stories', storiesRouter);
app.use('/api/templates', templatesRouter);
app.use('/api/export', exportRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// API documentation endpoint
app.get('/api', (req, res) => {
    res.json({
        name: 'NarrativeForge API',
        version: '1.0.0',
        description: 'Brand Storytelling Platform API',
        endpoints: {
            brands: {
                'GET /api/brands': 'List all brands',
                'GET /api/brands/:id': 'Get brand by ID',
                'POST /api/brands': 'Create new brand',
                'PUT /api/brands/:id': 'Update brand',
                'DELETE /api/brands/:id': 'Delete brand'
            },
            stories: {
                'GET /api/stories': 'List all stories (filter by brandId, storyType, isPublished)',
                'GET /api/stories/:id': 'Get story by ID',
                'POST /api/stories/generate': 'Generate new story',
                'PUT /api/stories/:id': 'Update story',
                'DELETE /api/stories/:id': 'Delete story',
                'POST /api/stories/:id/regenerate': 'Regenerate story with new parameters'
            },
            templates: {
                'GET /api/templates': 'List all templates (filter by category)',
                'GET /api/templates/:id': 'Get template by ID',
                'GET /api/templates/meta/categories': 'List template categories'
            }
        },
        storyTypes: [
            'brand-origin',
            'product-launch',
            'customer-success',
            'vision-narrative',
            'narrative-architecture'
        ],
        tones: ['professional', 'casual', 'inspirational', 'storytelling']
    });
});

// Serve frontend for all other routes (SPA support)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 NarrativeForge Server Started                        ║
║                                                           ║
║   Local:    http://localhost:${PORT}                        ║
║   API:      http://localhost:${PORT}/api                    ║
║                                                           ║
║   Ready to generate compelling brand stories!             ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
