const express = require('express');
const router = express.Router();
const {
    getAllStreams,
    getStreamById,
    getAllStreamsAdmin,
    createStream,
    updateStream,
    deleteStream,
    addSubStream,
    updateSubStream,
    deleteSubStream
} = require('../controllers/streamController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', getAllStreams);
router.get('/:id', getStreamById);

// Admin routes
router.get('/admin/all', protect, getAllStreamsAdmin);
router.post('/admin/create', protect, createStream);
router.put('/admin/:id', protect, updateStream);
router.delete('/admin/:id', protect, deleteStream);

// Sub-stream management routes
router.post('/admin/:id/substreams', protect, addSubStream);
router.put('/admin/:id/substreams/:subStreamId', protect, updateSubStream);
router.delete('/admin/:id/substreams/:subStreamId', protect, deleteSubStream);

module.exports = router;
