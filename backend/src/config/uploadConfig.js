const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

// Base storage directory
const STORAGE_BASE = path.join(__dirname, '../../storage');

// Ensure storage directories exist
const ensureDirectoryExists = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};

// Initialize base storage structure
ensureDirectoryExists(path.join(STORAGE_BASE, 'colleges'));

// Configure multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Get collegeId from request body or params
        const collegeId = req.body.collegeId || req.params.collegeId || 'temp';

        // Determine file type and category
        const fileType = file.mimetype.startsWith('image/') ? 'images' : 'videos';
        const category = req.body.category || 'gallery'; // logo, hero, or gallery

        // Create full path: storage/colleges/{collegeId}/{images|videos}/{category}/
        const uploadPath = path.join(STORAGE_BASE, 'colleges', collegeId, fileType, category);

        // Ensure directory exists
        ensureDirectoryExists(uploadPath);

        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Generate unique filename: timestamp-uuid-originalname
        const timestamp = Date.now();
        const uniqueId = crypto.randomBytes(4).toString('hex'); // 8-character hex string
        const ext = path.extname(file.originalname);
        const nameWithoutExt = path.basename(file.originalname, ext);
        const sanitizedName = nameWithoutExt.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);

        const filename = `${timestamp}-${uniqueId}-${sanitizedName}${ext}`;
        cb(null, filename);
    }
});

// File filter for validation
const fileFilter = (req, file, cb) => {
    // Allowed image types
    const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    // Allowed video types
    const videoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];

    const allowedTypes = [...imageTypes, ...videoTypes];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`), false);
    }
};

// Create multer upload instance with limits
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50MB max (will be checked separately for images)
        files: 20 // Max 20 files per request
    }
});

// Separate upload handlers for different use cases
const uploadHandlers = {
    // Single image upload
    singleImage: upload.single('image'),

    // Single video upload
    singleVideo: upload.single('video'),

    // Multiple media files
    multipleMedia: upload.array('media', 20),

    // Mixed fields (for complex forms)
    mixedFields: upload.fields([
        { name: 'logo', maxCount: 1 },
        { name: 'hero', maxCount: 1 },
        { name: 'gallery', maxCount: 20 }
    ])
};

// Custom middleware to validate image size separately
const validateImageSize = (req, res, next) => {
    if (req.file && req.file.mimetype.startsWith('image/')) {
        const maxImageSize = 5 * 1024 * 1024; // 5MB for images
        if (req.file.size > maxImageSize) {
            // Delete the uploaded file
            fs.unlinkSync(req.file.path);
            return res.status(400).json({
                success: false,
                message: 'Image file size exceeds 5MB limit'
            });
        }
    }

    if (req.files) {
        for (const file of (Array.isArray(req.files) ? req.files : Object.values(req.files).flat())) {
            if (file.mimetype.startsWith('image/')) {
                const maxImageSize = 5 * 1024 * 1024; // 5MB for images
                if (file.size > maxImageSize) {
                    // Delete all uploaded files
                    const filesToDelete = Array.isArray(req.files) ? req.files : Object.values(req.files).flat();
                    filesToDelete.forEach(f => fs.unlinkSync(f.path));

                    return res.status(400).json({
                        success: false,
                        message: 'One or more image files exceed 5MB limit'
                    });
                }
            }
        }
    }

    next();
};

module.exports = {
    upload,
    uploadHandlers,
    validateImageSize,
    STORAGE_BASE
};
