/**
 * Database Configuration
 * MongoDB connection setup with retry logic and proper error handling
 */

const mongoose = require('mongoose');
const dns = require('dns');

// Force Google DNS — fixes SRV lookup failures on networks with broken/IPv6-only DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async (retries = 3) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const conn = await mongoose.connect(process.env.MONGODB_URI, {
                serverSelectionTimeoutMS: 10000,
                socketTimeoutMS: 45000,
                family: 4, // Force IPv4 — fixes DNS resolution issues on some networks
            });

            console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
            console.log(`📊 Database: ${conn.connection.name}`);

            // Handle connection events
            mongoose.connection.on('error', (err) => {
                console.error('❌ MongoDB connection error:', err.message);
            });

            mongoose.connection.on('disconnected', () => {
                console.warn('⚠️  MongoDB disconnected');
            });

            mongoose.connection.on('reconnected', () => {
                console.log('🔄 MongoDB reconnected');
            });

            return; // Connected successfully, exit function

        } catch (error) {
            console.error(`❌ MongoDB connection attempt ${attempt}/${retries} failed: ${error.message}`);
            if (attempt < retries) {
                console.log(`⏳ Retrying in 5 seconds...`);
                await new Promise(resolve => setTimeout(resolve, 5000));
            } else {
                console.error('❌ All MongoDB connection attempts failed. Server will continue without database.');
                console.error('💡 Check your MONGODB_URI in .env and ensure your IP is whitelisted in MongoDB Atlas.');
            }
        }
    }
};

module.exports = connectDB;
