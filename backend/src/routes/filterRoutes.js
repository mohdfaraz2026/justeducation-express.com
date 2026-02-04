const express = require('express');
const router = express.Router();
const filterConfigController = require('../controllers/filterConfigController');
const filterOptionController = require('../controllers/filterOptionController');
const filterController = require('../controllers/filterController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/active', filterConfigController.getActiveFilters);

// Sync courses from streams (Admin only)
router.post('/sync-courses', protect, filterController.syncCoursesFromStreams);

// Admin routes - Filter Configuration
router.get('/config', protect, filterConfigController.getAllFilterConfigs);
router.get('/config/:filterId', protect, filterConfigController.getFilterConfig);
router.post('/config', protect, filterConfigController.createFilterConfig);
router.put('/config/:id', protect, filterConfigController.updateFilterConfig);
router.delete('/config/:id', protect, filterConfigController.deleteFilterConfig);
router.put('/config/:id/toggle', protect, filterConfigController.toggleFilterStatus);

// Admin routes - Filter Options
router.get('/:filterId/options', protect, filterOptionController.getFilterOptions);
router.get('/options/:id', protect, filterOptionController.getFilterOption);
router.post('/:filterId/options', protect, filterOptionController.createFilterOption);
router.post('/:filterId/options/bulk', protect, filterOptionController.bulkCreateFilterOptions);
router.put('/options/:id', protect, filterOptionController.updateFilterOption);
router.delete('/options/:id', protect, filterOptionController.deleteFilterOption);
router.put('/options/reorder', protect, filterOptionController.reorderFilterOptions);

module.exports = router;
