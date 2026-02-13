/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const collegeController = require('../controllers/collegeController');
const streamController = require('../controllers/streamController');
const stateController = require('../controllers/stateController');
const cityController = require('../controllers/cityController');
const courseController = require('../controllers/courseController');

// Authentication routes
router.post('/login', adminController.login);
router.post('/register', adminController.register);

// Protected routes (add authentication middleware when ready)
router.get('/me', adminController.getMe);

// College management routes
router.get('/colleges', collegeController.getColleges);
router.get('/colleges/:id', collegeController.getCollegeById);
router.post('/colleges', collegeController.createCollege);
router.put('/colleges/:id', collegeController.updateCollege);
router.delete('/colleges/:id', collegeController.deleteCollege);

// Lookup routes for admin forms
router.get('/streams', streamController.getStreams);
router.get('/states', stateController.getStates);
router.get('/cities', cityController.getCities);
router.get('/courses', courseController.getCourses);

module.exports = router;
