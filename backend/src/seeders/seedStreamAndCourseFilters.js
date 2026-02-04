const mongoose = require('mongoose');
require('dotenv').config();
const FilterConfig = require('../models/FilterConfig');
const FilterOption = require('../models/FilterOption');
const Stream = require('../models/Stream');

const seedStreamAndCourseFilters = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Fetch all streams from database
        const streams = await Stream.find({});
        console.log(`Found ${streams.length} streams in database\n`);

        // ========== STREAM FILTER ==========

        // Delete existing Stream filter
        await FilterConfig.deleteOne({ filterId: 'stream' });
        await FilterOption.deleteMany({ filterId: 'stream' });

        // Create Stream filter configuration
        await FilterConfig.create({
            filterId: 'stream',
            name: 'Stream',
            displayName: 'Stream',
            type: 'checkbox',
            collegeField: 'stream',
            order: 3, // After City and State
            isActive: true,
            showSearch: false,
            queryOperator: '$in'
        });

        console.log('✅ Created Stream filter configuration');

        // Create Stream options from database
        const streamOptions = streams.map((stream, index) => ({
            filterId: 'stream',
            value: stream.name,
            label: stream.name,
            order: index,
            isActive: true,
            metadata: {
                streamId: stream.id,
                slug: stream.id, // e.g., "engineering", "medical"
                color: stream.color,
                image: stream.image
            }
        }));

        await FilterOption.insertMany(streamOptions);
        console.log(`✅ Created ${streamOptions.length} stream options\n`);

        // ========== COURSES FILTER ==========

        // Delete existing Courses filter
        await FilterConfig.deleteOne({ filterId: 'courses' });
        await FilterOption.deleteMany({ filterId: 'courses' });

        // Create Courses filter configuration
        await FilterConfig.create({
            filterId: 'courses',
            name: 'Courses',
            displayName: 'Courses',
            type: 'checkbox',
            collegeField: 'courses',
            order: 4, // After Stream
            isActive: true,
            showSearch: true, // Enable search as there will be many courses
            queryOperator: '$in'
        });

        console.log('✅ Created Courses filter configuration');

        // Extract all courses (subStreams) from all streams
        const allCourses = [];
        let order = 0;

        streams.forEach(stream => {
            if (stream.subStreams && stream.subStreams.length > 0) {
                stream.subStreams.forEach(course => {
                    allCourses.push({
                        filterId: 'courses',
                        value: course.name,
                        label: `${course.name} (${stream.name})`, // e.g., "B.Tech (Engineering)"
                        order: order++,
                        isActive: true,
                        metadata: {
                            streamName: stream.name,
                            streamId: stream.id,
                            courseCode: course.code || '',
                            duration: course.duration || '',
                            slug: course.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') // e.g., "btech"
                        }
                    });
                });
            }
        });

        if (allCourses.length > 0) {
            await FilterOption.insertMany(allCourses);
            console.log(`✅ Created ${allCourses.length} course options\n`);
        } else {
            console.log('⚠️  No courses found in streams\n');
        }

        // ========== SUMMARY ==========
        console.log('🎉 Stream and Courses filters seeded successfully!\n');
        console.log('Summary:');
        console.log(`- Stream Filter: ${streamOptions.length} options`);
        console.log(`- Courses Filter: ${allCourses.length} options (with search enabled)`);
        console.log('\nSample Stream Options:');
        streamOptions.slice(0, 5).forEach(opt => console.log(`  - ${opt.label} (slug: ${opt.metadata.slug})`));

        if (allCourses.length > 0) {
            console.log('\nSample Course Options:');
            allCourses.slice(0, 5).forEach(opt => console.log(`  - ${opt.label} (slug: ${opt.metadata.slug})`));
        }

        console.log('\n✅ Ready for SEO-friendly URLs!');
        console.log('Example URLs:');
        console.log('  - /engineering-colleges');
        console.log('  - /engineering-colleges/btech');
        console.log('  - /medical-colleges/mbbs');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding filters:', error);
        process.exit(1);
    }
};

seedStreamAndCourseFilters();
