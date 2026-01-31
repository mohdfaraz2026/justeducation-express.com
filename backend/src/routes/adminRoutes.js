const express = require('express');
const router = express.Router();
const {
    login,
    register,
    getMe
} = require('../controllers/adminController');
const {
    createStream,
    updateStream,
    deleteStream,
    getAllStreamsAdmin
} = require('../controllers/streamController');
const {
    createCollege,
    updateCollege,
    deleteCollege,
    getAllCollegesAdmin,
    getCollegeByIdAdmin
} = require('../controllers/collegeController');
const { protect, authorize } = require('../middleware/auth');

// Auth routes
router.post('/login', login);
router.post('/register', register);
router.get('/me', protect, getMe);

// Stream management routes (protected)
router.get('/streams', protect, getAllStreamsAdmin);
router.post('/streams', protect, createStream);
router.put('/streams/:id', protect, updateStream);
router.delete('/streams/:id', protect, deleteStream);

// College management routes (protected)
router.get('/colleges', protect, getAllCollegesAdmin);
router.get('/colleges/:id', protect, getCollegeByIdAdmin);
router.post('/colleges', protect, createCollege);
router.put('/colleges/:id', protect, updateCollege);
router.delete('/colleges/:id', protect, deleteCollege);

module.exports = router;
