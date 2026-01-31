const mongoose = require('mongoose');
const College = require('../models/College');
require('dotenv').config();

const deleteAllColleges = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const result = await College.deleteMany({});
        console.log(`✅ Successfully deleted ${result.deletedCount} colleges`);

        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error deleting colleges:', error);
        process.exit(1);
    }
};

deleteAllColleges();
