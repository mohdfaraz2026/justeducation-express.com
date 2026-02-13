/**
 * Course Routes
 */

const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

// GET /api/courses - Get all courses (with optional filters)
router.get('/', courseController.getCourses);

// GET /api/courses/:slug - Get single course by slug
router.get('/:slug', courseController.getCourseBySlug);

// GET /api/courses/:slug/specializations - Get course specializations
router.get('/:slug/specializations', courseController.getCourseSpecializations);

module.exports = router;
