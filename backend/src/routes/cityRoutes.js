/**
 * City Routes
 */

const express = require('express');
const router = express.Router();
const cityController = require('../controllers/cityController');

// GET /api/cities - Get all cities (with optional filters)
router.get('/', cityController.getCities);

// GET /api/cities/with-colleges - Get cities with college counts
router.get('/with-colleges', cityController.getCitiesWithColleges);

// GET /api/cities/:slug - Get single city by slug
router.get('/:slug', cityController.getCityBySlug);

module.exports = router;
