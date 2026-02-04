// Script to clear all filter data from database
// Run this if you want to start fresh and manage all filters from admin panel
// Usage: node src/utils/clearFilters.js

const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');

const clearFilters = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Delete all filter configs and options
        await FilterConfig.deleteMany({});
        await FilterOption.deleteMany({});

        console.log('✅ All filter data cleared successfully!');
        console.log('You can now add filters from the admin panel at /admin/filters');

        process.exit(0);
    } catch (error) {
        console.error('Error clearing filters:', error);
        process.exit(1);
    }
};

clearFilters();
