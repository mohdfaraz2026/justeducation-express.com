const express = require('express');
const router = express.Router();
const { uploadHandlers, validateImageSize } = require('../config/uploadConfig');
const storageService = require('../services/storageService');
const { protect } = require('../middleware/auth');

/**
 * @route   POST /api/upload/image
 * @desc    Upload a single image
 * @access  Private (Admin)
 */
router.post('/image', protect, uploadHandlers.singleImage, validateImageSize, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No image file provided'
            });
        }

        const collegeId = req.body.collegeId || 'temp';
        const category = req.body.category || 'gallery';

        const fileInfo = storageService.saveFile(
            req.file,
            collegeId,
            'images',
            category
        );

        res.status(200).json({
            success: true,
            message: 'Image uploaded successfully',
            data: fileInfo
        });
    } catch (error) {
        console.error('Error uploading image:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload image',
            error: error.message
        });
    }
});

/**
 * @route   POST /api/upload/video
 * @desc    Upload a single video
 * @access  Private (Admin)
 */
router.post('/video', protect, uploadHandlers.singleVideo, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No video file provided'
            });
        }

        // Validate video size (50MB max)
        const maxVideoSize = 50 * 1024 * 1024;
        if (req.file.size > maxVideoSize) {
            // Delete the uploaded file
            const fs = require('fs');
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: 'Video file size exceeds 50MB limit'
            });
        }

        const collegeId = req.body.collegeId || 'temp';
        const category = req.body.category || 'gallery';

        const fileInfo = storageService.saveFile(
            req.file,
            collegeId,
            'videos',
            category
        );

        res.status(200).json({
            success: true,
            message: 'Video uploaded successfully',
            data: fileInfo
        });
    } catch (error) {
        console.error('Error uploading video:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload video',
            error: error.message
        });
    }
});

/**
 * @route   POST /api/upload/media
 * @desc    Upload multiple media files (images and videos)
 * @access  Private (Admin)
 */
router.post('/media', protect, uploadHandlers.multipleMedia, validateImageSize, async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No media files provided'
            });
        }

        const collegeId = req.body.collegeId || 'temp';
        const category = req.body.category || 'gallery';

        // Process all uploaded files
        const uploadedFiles = req.files.map(file => {
            const type = file.mimetype.startsWith('image/') ? 'images' : 'videos';
            return storageService.saveFile(file, collegeId, type, category);
        });

        res.status(200).json({
            success: true,
            message: `${uploadedFiles.length} file(s) uploaded successfully`,
            data: uploadedFiles
        });
    } catch (error) {
        console.error('Error uploading media:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload media files',
            error: error.message
        });
    }
});

/**
 * @route   DELETE /api/upload/:filename
 * @desc    Delete an uploaded file
 * @access  Private (Admin)
 */
router.delete('/:filename', protect, async (req, res) => {
    try {
        const { filename } = req.params;
        const collegeId = req.query.collegeId || req.body.collegeId;

        if (!collegeId) {
            return res.status(400).json({
                success: false,
                message: 'College ID is required'
            });
        }

        // Construct file URL/path
        const fileUrl = `colleges/${collegeId}/${filename}`;

        const deleted = storageService.deleteFile(fileUrl);

        if (deleted) {
            res.status(200).json({
                success: true,
                message: 'File deleted successfully'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }
    } catch (error) {
        console.error('Error deleting file:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete file',
            error: error.message
        });
    }
});

/**
 * @route   POST /api/upload/college/:collegeId/init
 * @desc    Initialize directory structure for a college
 * @access  Private (Admin)
 */
router.post('/college/:collegeId/init', protect, async (req, res) => {
    try {
        const { collegeId } = req.params;

        storageService.createCollegeDirectory(collegeId);

        res.status(200).json({
            success: true,
            message: 'College directory structure created successfully',
            collegeId: collegeId
        });
    } catch (error) {
        console.error('Error creating college directory:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create college directory',
            error: error.message
        });
    }
});

/**
 * @route   GET /api/upload/college/:collegeId/stats
 * @desc    Get storage statistics for a college
 * @access  Private (Admin)
 */
router.get('/college/:collegeId/stats', protect, async (req, res) => {
    try {
        const { collegeId } = req.params;

        const stats = storageService.getCollegeStorageStats(collegeId);

        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Error getting storage stats:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get storage statistics',
            error: error.message
        });
    }
});

module.exports = router;
