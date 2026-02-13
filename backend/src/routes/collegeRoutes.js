/**
 * College Routes
 */

const express = require('express');
const router = express.Router();
const collegeController = require('../controllers/collegeController');

// Public routes
router.get('/', collegeController.getColleges);
router.get('/:slug', collegeController.getCollegeBySlug);

// Admin routes (add authentication middleware when ready)
router.get('/id/:id', collegeController.getCollegeById);
router.post('/', collegeController.createCollege);
router.put('/:id', collegeController.updateCollege);
router.delete('/:id', collegeController.deleteCollege);

module.exports = router;
