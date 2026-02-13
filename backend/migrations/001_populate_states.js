/**
 * Migration Script: Populate States Collection
 * 
 * Extracts unique states from existing colleges and creates State documents
 * Run this ONCE before other migrations
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const College = require('../src/models/College');
const State = require('../src/models/State');

// Indian state code mapping
const STATE_CODES = {
    'Andhra Pradesh': 'AP',
    'Arunachal Pradesh': 'AR',
    'Assam': 'AS',
    'Bihar': 'BR',
    'Chhattisgarh': 'CG',
    'Goa': 'GA',
    'Gujarat': 'GJ',
    'Haryana': 'HR',
    'Himachal Pradesh': 'HP',
    'Jharkhand': 'JH',
    'Karnataka': 'KA',
    'Kerala': 'KL',
    'Madhya Pradesh': 'MP',
    'Maharashtra': 'MH',
    'Manipur': 'MN',
    'Meghalaya': 'ML',
    'Mizoram': 'MZ',
    'Nagaland': 'NL',
    'Odisha': 'OD',
    'Punjab': 'PB',
    'Rajasthan': 'RJ',
    'Sikkim': 'SK',
    'Tamil Nadu': 'TN',
    'Telangana': 'TG',
    'Tripura': 'TR',
    'Uttar Pradesh': 'UP',
    'Uttarakhand': 'UK',
    'West Bengal': 'WB',
    'Delhi': 'DL',
    'Jammu and Kashmir': 'JK',
    'Ladakh': 'LA',
    'Puducherry': 'PY',
    'Chandigarh': 'CH',
    'Dadra and Nagar Haveli and Daman and Diu': 'DN',
    'Lakshadweep': 'LD',
    'Andaman and Nicobar Islands': 'AN'
};

function toSlug(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

async function migrateStates() {
    try {
        console.log('🔗 Connecting to MongoDB...');
        console.log('📍 URI:', process.env.MONGODB_URI ? 'Found' : 'NOT FOUND');

        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000
        });
        console.log('✅ Connected to MongoDB\n');

        // Extract unique states from colleges
        const uniqueStates = await College.distinct('location.state');
        console.log(`Found ${uniqueStates.length} unique states in colleges\n`);

        const stateMap = {};
        let created = 0;
        let skipped = 0;

        for (const stateName of uniqueStates) {
            if (!stateName || stateName.trim() === '') {
                console.log(`⚠️  Skipping empty state`);
                skipped++;
                continue;
            }

            // Check if already exists
            const existing = await State.findOne({ name: stateName });
            if (existing) {
                console.log(`✓ State already exists: ${stateName}`);
                stateMap[stateName] = existing._id;
                skipped++;
                continue;
            }

            const stateDoc = {
                name: stateName.trim(),
                slug: toSlug(stateName),
                code: STATE_CODES[stateName] || stateName.substring(0, 2).toUpperCase(),
                country: 'India',
                meta: {
                    totalCities: 0,
                    totalColleges: 0
                },
                isActive: true
            };

            const newState = await State.create(stateDoc);
            stateMap[stateName] = newState._id;
            console.log(`✅ Created state: ${stateName} (${stateDoc.code})`);
            created++;
        }

        console.log(`\n📊 Summary:`);
        console.log(`   Created: ${created}`);
        console.log(`   Skipped: ${skipped}`);
        console.log(`   Total: ${uniqueStates.length}`);

        // Save mapping for next migration
        const fs = require('fs');
        fs.writeFileSync(
            './migrations/state_mapping.json',
            JSON.stringify(stateMap, null, 2)
        );
        console.log(`\n💾 State ID mapping saved to state_mapping.json`);

        await mongoose.disconnect();
        console.log('\n✅ Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

// Run migration
if (require.main === module) {
    migrateStates();
}

module.exports = migrateStates;
