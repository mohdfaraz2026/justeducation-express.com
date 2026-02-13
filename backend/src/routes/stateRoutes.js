/**
 * State Routes
 */

const express = require('express');
const router = express.Router();
const stateController = require('../controllers/stateController');

// GET /api/states - Get all states
router.get('/', stateController.getStates);

// GET /api/states/:slug - Get single state by slug
router.get('/:slug', stateController.getStateBySlug);

module.exports = router;
