/**
 * NarrativeForge - Input Validator
 * Centralized validation for API requests
 */

// Allowed values for validation
const ALLOWED_STORY_TYPES = [
    'brand-origin',
    'product-launch',
    'customer-success',
    'vision-narrative',
    'narrative-architecture'
];

const ALLOWED_TONES = [
    'professional',
    'casual',
    'inspirational',
    'storytelling'
];

/**
 * Sanitize HTML and script tags from user input
 */
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;

    return input
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<[^>]*>/g, '')
        .trim();
}

/**
 * Validate brand data
 */
function validateBrand(data, isUpdate = false) {
    const errors = [];

    // Name validation (required for creation)
    if (!isUpdate) {
        if (!data.name) {
            errors.push({ field: 'name', message: 'Brand name is required' });
        } else if (typeof data.name !== 'string') {
            errors.push({ field: 'name', message: 'Brand name must be a string' });
        } else if (data.name.length < 2) {
            errors.push({ field: 'name', message: 'Brand name must be at least 2 characters' });
        } else if (data.name.length > 100) {
            errors.push({ field: 'name', message: 'Brand name must be less than 100 characters' });
        }
    }

    // Optional field validations
    const stringFields = ['industry', 'mission', 'vision', 'values', 'targetAudience', 'tagline', 'foundingStory', 'uniqueProposition'];

    for (const field of stringFields) {
        if (data[field] !== undefined && data[field] !== null) {
            if (typeof data[field] !== 'string') {
                errors.push({ field, message: `${field} must be a string` });
            } else if (data[field].length > 2000) {
                errors.push({ field, message: `${field} must be less than 2000 characters` });
            }
        }
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized: errors.length === 0 ? sanitizeBrandData(data) : null
    };
}

/**
 * Sanitize brand data
 */
function sanitizeBrandData(data) {
    const sanitized = {};

    if (data.name) sanitized.name = sanitizeInput(data.name);
    if (data.industry !== undefined) sanitized.industry = sanitizeInput(data.industry);
    if (data.mission !== undefined) sanitized.mission = sanitizeInput(data.mission);
    if (data.vision !== undefined) sanitized.vision = sanitizeInput(data.vision);
    if (data.values !== undefined) sanitized.values = sanitizeInput(data.values);
    if (data.targetAudience !== undefined) sanitized.targetAudience = sanitizeInput(data.targetAudience);
    if (data.tagline !== undefined) sanitized.tagline = sanitizeInput(data.tagline);
    if (data.foundingStory !== undefined) sanitized.foundingStory = sanitizeInput(data.foundingStory);
    if (data.uniqueProposition !== undefined) sanitized.uniqueProposition = sanitizeInput(data.uniqueProposition);

    return sanitized;
}

/**
 * Validate story generation request
 */
function validateStoryGeneration(data) {
    const errors = [];

    // Either brandId or customBrandData is required
    if (!data.brandId && !data.customBrandData) {
        errors.push({ field: 'brandId', message: 'Either brandId or customBrandData is required' });
    }

    // Validate customBrandData if provided
    if (data.customBrandData) {
        const brandValidation = validateBrand(data.customBrandData);
        if (!brandValidation.isValid) {
            errors.push(...brandValidation.errors.map(e => ({
                field: `customBrandData.${e.field}`,
                message: e.message
            })));
        }
    }

    // Validate storyType
    if (data.storyType && !ALLOWED_STORY_TYPES.includes(data.storyType)) {
        errors.push({
            field: 'storyType',
            message: `Invalid story type. Allowed values: ${ALLOWED_STORY_TYPES.join(', ')}`
        });
    }

    // Validate tone
    if (data.tone && !ALLOWED_TONES.includes(data.tone)) {
        errors.push({
            field: 'tone',
            message: `Invalid tone. Allowed values: ${ALLOWED_TONES.join(', ')}`
        });
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized: errors.length === 0 ? {
            brandId: data.brandId,
            storyType: data.storyType || 'brand-origin',
            tone: data.tone || 'professional',
            customBrandData: data.customBrandData ? sanitizeBrandData(data.customBrandData) : null
        } : null
    };
}

/**
 * Validate story update request
 */
function validateStoryUpdate(data) {
    const errors = [];

    // Validate title if provided
    if (data.title !== undefined) {
        if (typeof data.title !== 'string') {
            errors.push({ field: 'title', message: 'Title must be a string' });
        } else if (data.title.length < 1) {
            errors.push({ field: 'title', message: 'Title cannot be empty' });
        } else if (data.title.length > 200) {
            errors.push({ field: 'title', message: 'Title must be less than 200 characters' });
        }
    }

    // Validate content if provided
    if (data.content !== undefined) {
        if (typeof data.content !== 'string') {
            errors.push({ field: 'content', message: 'Content must be a string' });
        }
    }

    // Validate storyType if provided
    if (data.storyType && !ALLOWED_STORY_TYPES.includes(data.storyType)) {
        errors.push({
            field: 'storyType',
            message: `Invalid story type. Allowed values: ${ALLOWED_STORY_TYPES.join(', ')}`
        });
    }

    // Validate tone if provided
    if (data.tone && !ALLOWED_TONES.includes(data.tone)) {
        errors.push({
            field: 'tone',
            message: `Invalid tone. Allowed values: ${ALLOWED_TONES.join(', ')}`
        });
    }

    // Validate isPublished if provided
    if (data.isPublished !== undefined && typeof data.isPublished !== 'boolean') {
        errors.push({ field: 'isPublished', message: 'isPublished must be a boolean' });
    }

    return {
        isValid: errors.length === 0,
        errors,
        sanitized: errors.length === 0 ? {
            title: data.title !== undefined ? sanitizeInput(data.title) : undefined,
            content: data.content !== undefined ? data.content : undefined, // Don't sanitize markdown content
            storyType: data.storyType,
            tone: data.tone,
            isPublished: data.isPublished,
            narrativeElements: data.narrativeElements
        } : null
    };
}

/**
 * Format validation errors for API response
 */
function formatValidationError(errors) {
    return {
        success: false,
        error: 'Validation failed',
        details: errors
    };
}

/**
 * Validate user registration data
 */
function validateUser(data) {
    const errors = [];

    // Username validation
    if (!data.username) {
        errors.push({ field: 'username', message: 'Username is required' });
    } else if (typeof data.username !== 'string') {
        errors.push({ field: 'username', message: 'Username must be a string' });
    } else if (data.username.length < 3) {
        errors.push({ field: 'username', message: 'Username must be at least 3 characters' });
    } else if (data.username.length > 30) {
        errors.push({ field: 'username', message: 'Username must be less than 30 characters' });
    } else if (!/^[a-zA-Z0-9_]+$/.test(data.username)) {
        errors.push({ field: 'username', message: 'Username can only contain letters, numbers, and underscores' });
    }

    // Email validation
    if (!data.email) {
        errors.push({ field: 'email', message: 'Email is required' });
    } else if (typeof data.email !== 'string') {
        errors.push({ field: 'email', message: 'Email must be a string' });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push({ field: 'email', message: 'Please enter a valid email address' });
    }

    // Password validation
    if (!data.password) {
        errors.push({ field: 'password', message: 'Password is required' });
    } else if (typeof data.password !== 'string') {
        errors.push({ field: 'password', message: 'Password must be a string' });
    } else if (data.password.length < 6) {
        errors.push({ field: 'password', message: 'Password must be at least 6 characters' });
    } else if (data.password.length > 100) {
        errors.push({ field: 'password', message: 'Password must be less than 100 characters' });
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

/**
 * Validate login data
 */
function validateLogin(data) {
    const errors = [];

    if (!data.username) {
        errors.push({ field: 'username', message: 'Username is required' });
    }

    if (!data.password) {
        errors.push({ field: 'password', message: 'Password is required' });
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

module.exports = {
    validateBrand,
    validateStoryGeneration,
    validateStoryUpdate,
    validateUser,
    validateLogin,
    formatValidationError,
    sanitizeInput,
    ALLOWED_STORY_TYPES,
    ALLOWED_TONES
};
