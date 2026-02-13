/**
 * Migration Script: Populate Cities Collection
 * 
 * Extracts unique cities from existing colleges and creates City documents
 * Requires: state_mapping.json from previous migration
 * Run this AFTER 001_populate_states.js
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const fs = require('fs');
const College = require('../src/models/College');
const City = require('../src/models/City');
const State = require('../src/models/State');

function toSlug(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

async function migrateCities() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('📊 Connected to MongoDB\n');

        // Load state mapping
        let stateMap = {};
        try {
            const mapData = fs.readFileSync('./migrations/state_mapping.json', 'utf8');
            stateMap = JSON.parse(mapData);
            console.log(`✓ Loaded state mapping (${Object.keys(stateMap).length} states)\n`);
        } catch (err) {
            console.log('⚠️  No state mapping found, will query database for states\n');
        }

        // Extract unique city-state combinations
        const citiesRaw = await College.aggregate([
            {
                $group: {
                    _id: {
                        city: '$location.city',
                        state: '$location.state'
                    }
                }
            }
        ]);

        console.log(`Found ${citiesRaw.length} unique city-state combinations\n`);

        const cityMap = {};
        let created = 0;
        let skipped = 0;
        let errors = 0;

        for (const { _id } of citiesRaw) {
            const { city, state } = _id;

            if (!city || !state || city.trim() === '' || state.trim() === '') {
                console.log(`⚠️  Skipping invalid city-state: "${city}", "${state}"`);
                errors++;
                continue;
            }

            // Get state ID
            let stateId = stateMap[state];
            if (!stateId) {
                const stateDoc = await State.findOne({ name: state });
                if (stateDoc) {
                    stateId = stateDoc._id;
                    stateMap[state] = stateId;
                } else {
                    console.log(`❌ State not found: ${state} (for city: ${city})`);
                    errors++;
                    continue;
                }
            }

            // Check if city already exists
            const existing = await City.findOne({ name: city, stateId });
            if (existing) {
                console.log(`✓ City already exists: ${city}, ${state}`);
                cityMap[`${city}|${state}`] = existing._id;
                skipped++;
                continue;
            }

            const cityDoc = {
                name: city.trim(),
                slug: toSlug(city),
                stateId: stateId,
                coordinates: {
                    lat: null,
                    lng: null
                },
                meta: {
                    totalColleges: 0,
                    popular: false
                },
                isActive: true
            };

            const newCity = await City.create(cityDoc);
            cityMap[`${city}|${state}`] = newCity._id;
            console.log(`✅ Created city: ${city}, ${state}`);
            created++;
        }

        console.log(`\n📊 Summary:`);
        console.log(`   Created: ${created}`);
        console.log(`   Skipped: ${skipped}`);
        console.log(`   Errors: ${errors}`);
        console.log(`   Total: ${citiesRaw.length}`);

        // Save mapping for next migration
        fs.writeFileSync(
            './migrations/city_mapping.json',
            JSON.stringify(cityMap, null, 2)
        );
        console.log(`\n💾 City ID mapping saved to city_mapping.json`);

        await mongoose.disconnect();
        console.log('\n✅ Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

// Run migration
if (require.main === module) {
    migrateCities();
}

module.exports = migrateCities;
