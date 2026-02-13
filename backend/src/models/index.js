/**
 * Centralized Model Exports
 * Professional architecture - single source of truth
 */

// Core Models
const Admin = require('./Admin');
const Stream = require('./Stream');
const College = require('./College');

// Normalized Location Models
const State = require('./State');
const City = require('./City');

// Normalized Course Models
const Course = require('./Course');
const Specialization = require('./Specialization');

// Junction Table
const CollegeProgram = require('./CollegeProgram');

module.exports = {
    // Core
    Admin,
    Stream,
    College,

    // Location
    State,
    City,

    // Courses
    Course,
    Specialization,

    // Junction
    CollegeProgram
};
