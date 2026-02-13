/**
 * Test MongoDB Connection
 * Quick script to verify database connectivity before running migrations
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function testConnection() {
    try {
        console.log('🔗 Testing MongoDB connection...');
        console.log('📍 URI Status:', process.env.MONGODB_URI ? '✅ Found' : '❌ NOT FOUND\n');

        if (!process.env.MONGODB_URI) {
            console.error('❌ MONGODB_URI not found in .env file');
            process.exit(1);
        }

        const maskedUri = process.env.MONGODB_URI.replace(/:([^:@]+)@/, ':****@');
        console.log('🌐 Connecting to:', maskedUri);

        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log('\n✅ Successfully connected to MongoDB!');
        console.log('📊 Database:', mongoose.connection.db.databaseName);
        console.log('🏠 Host:', mongoose.connection.host);

        await mongoose.disconnect();
        console.log('\n👋 Disconnected successfully');

    } catch (error) {
        console.error('\n❌ Connection failed:');

        if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') {
            console.error('🌐 DNS Resolution Error - Cannot reach MongoDB host');
            console.error('   Possible causes:');
            console.error('    - No internet connection');
            console.error('    - Firewall blocking access');
            console.error('    - MongoDB Atlas cluster paused/deleted');
            console.error('    - VPN/proxy issues');
        } else if (error.name === 'MongooseServerSelectionError') {
            console.error('⏱️  Server Selection Timeout');
            console.error('   The database server didnt respond in time');
        } else {
            console.error('   Error:', error.message);
        }

        process.exit(1);
    }
}

// Run test
if (require.main === module) {
    testConnection();
}

module.exports = testConnection;
