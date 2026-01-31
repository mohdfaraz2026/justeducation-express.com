const path = require('path');
const fs = require('fs');
const { STORAGE_BASE } = require('../config/uploadConfig');

/**
 * Storage Service - Abstraction layer for file storage
 * This service can be easily swapped with a CDN implementation (Cloudinary, S3, etc.)
 * without changing the rest of the application code.
 */

class StorageService {
    constructor() {
        this.baseUrl = process.env.BASE_URL || 'http://localhost:5000';
        this.storageBase = STORAGE_BASE;
    }

    /**
     * Save a file to storage
     * @param {Object} file - Multer file object
     * @param {String} collegeId - College ID for organization
     * @param {String} type - File type (images/videos)
     * @param {String} category - Category (logo/hero/gallery)
     * @returns {Object} - File information with URL
     */
    saveFile(file, collegeId, type, category) {
        if (!file) {
            throw new Error('No file provided');
        }

        // File is already saved by multer, we just need to generate the URL
        const relativePath = this.getRelativePath(file.path);
        const url = this.getFileUrl(relativePath);

        return {
            filename: file.filename,
            originalName: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            path: relativePath,
            url: url,
            collegeId: collegeId,
            type: type,
            category: category
        };
    }

    /**
     * Get relative path from absolute path
     * @param {String} absolutePath - Absolute file path
     * @returns {String} - Relative path from storage base
     */
    getRelativePath(absolutePath) {
        return path.relative(this.storageBase, absolutePath).replace(/\\/g, '/');
    }

    /**
     * Generate accessible URL for a file
     * @param {String} filepath - Relative file path
     * @returns {String} - Full URL to access the file
     */
    getFileUrl(filepath) {
        // Remove leading slash if present
        const cleanPath = filepath.startsWith('/') ? filepath.substring(1) : filepath;
        return `${this.baseUrl}/storage/${cleanPath}`;
    }

    /**
     * Delete a file from storage
     * @param {String} fileUrl - URL or path of the file to delete
     * @returns {Boolean} - Success status
     */
    deleteFile(fileUrl) {
        try {
            // Extract relative path from URL
            let relativePath;
            if (fileUrl.includes('/storage/')) {
                relativePath = fileUrl.split('/storage/')[1];
            } else {
                relativePath = fileUrl;
            }

            const absolutePath = path.join(this.storageBase, relativePath);

            if (fs.existsSync(absolutePath)) {
                fs.unlinkSync(absolutePath);
                console.log(`Deleted file: ${absolutePath}`);
                return true;
            } else {
                console.warn(`File not found: ${absolutePath}`);
                return false;
            }
        } catch (error) {
            console.error('Error deleting file:', error);
            return false;
        }
    }

    /**
     * Create directory structure for a college
     * @param {String} collegeId - College ID
     */
    createCollegeDirectory(collegeId) {
        const directories = [
            path.join(this.storageBase, 'colleges', collegeId, 'images', 'logo'),
            path.join(this.storageBase, 'colleges', collegeId, 'images', 'hero'),
            path.join(this.storageBase, 'colleges', collegeId, 'images', 'gallery'),
            path.join(this.storageBase, 'colleges', collegeId, 'videos', 'gallery')
        ];

        directories.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
                console.log(`Created directory: ${dir}`);
            }
        });
    }

    /**
     * Clean up unused media files for a college
     * @param {String} collegeId - College ID
     * @param {Array} activeFiles - Array of active file URLs/paths
     */
    cleanupCollegeMedia(collegeId, activeFiles = []) {
        try {
            const collegePath = path.join(this.storageBase, 'colleges', collegeId);

            if (!fs.existsSync(collegePath)) {
                return;
            }

            // Get all files in college directory
            const allFiles = this.getAllFilesInDirectory(collegePath);

            // Convert active files to relative paths
            const activeRelativePaths = activeFiles.map(fileUrl => {
                if (fileUrl.includes('/storage/')) {
                    return fileUrl.split('/storage/')[1];
                }
                return fileUrl;
            });

            // Delete files not in active list
            allFiles.forEach(filePath => {
                const relativePath = this.getRelativePath(filePath);
                if (!activeRelativePaths.includes(relativePath)) {
                    fs.unlinkSync(filePath);
                    console.log(`Cleaned up unused file: ${filePath}`);
                }
            });
        } catch (error) {
            console.error('Error cleaning up college media:', error);
        }
    }

    /**
     * Get all files in a directory recursively
     * @param {String} dirPath - Directory path
     * @returns {Array} - Array of file paths
     */
    getAllFilesInDirectory(dirPath) {
        let files = [];

        const items = fs.readdirSync(dirPath);

        items.forEach(item => {
            const fullPath = path.join(dirPath, item);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                files = files.concat(this.getAllFilesInDirectory(fullPath));
            } else {
                files.push(fullPath);
            }
        });

        return files;
    }

    /**
     * Get storage statistics for a college
     * @param {String} collegeId - College ID
     * @returns {Object} - Storage statistics
     */
    getCollegeStorageStats(collegeId) {
        try {
            const collegePath = path.join(this.storageBase, 'colleges', collegeId);

            if (!fs.existsSync(collegePath)) {
                return {
                    totalFiles: 0,
                    totalSize: 0,
                    images: 0,
                    videos: 0
                };
            }

            const allFiles = this.getAllFilesInDirectory(collegePath);
            let totalSize = 0;
            let images = 0;
            let videos = 0;

            allFiles.forEach(filePath => {
                const stat = fs.statSync(filePath);
                totalSize += stat.size;

                if (filePath.includes('/images/')) {
                    images++;
                } else if (filePath.includes('/videos/')) {
                    videos++;
                }
            });

            return {
                totalFiles: allFiles.length,
                totalSize: totalSize,
                totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
                images: images,
                videos: videos
            };
        } catch (error) {
            console.error('Error getting storage stats:', error);
            return null;
        }
    }
}

// Export singleton instance
module.exports = new StorageService();
