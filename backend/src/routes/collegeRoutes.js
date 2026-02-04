const express = require('express');
const router = express.Router();
const {
    getAllColleges,
    getCollegeById
} = require('../controllers/collegeController');

// Public routes
router.get('/', getAllColleges);
router.get('/:id', getCollegeById);

module.exports = router;
