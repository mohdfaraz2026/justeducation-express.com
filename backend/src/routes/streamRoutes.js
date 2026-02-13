/**
 * Stream Routes
 */

const express = require('express');
const router = express.Router();
const streamController = require('../controllers/streamController');

// GET /api/streams - Get all streams
router.get('/', streamController.getStreams);

// GET /api/streams/:slug - Get single stream by slug
router.get('/:slug', streamController.getStreamBySlug);

// GET /api/streams/:slug/courses - Get courses for a stream
router.get('/:slug/courses', streamController.getStreamCourses);

module.exports = router;
