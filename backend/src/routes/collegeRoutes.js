const express = require('express');
const router = express.Router();
const {
    getAllColleges,
    getCollegeById,
    getFilterOptions
} = require('../controllers/collegeController');

// Public routes
router.get('/', getAllColleges);
router.get('/filters', getFilterOptions);
router.get('/:id', getCollegeById);

module.exports = router;
